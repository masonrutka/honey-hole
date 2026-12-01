import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { enabledProviders, resetProviderCache } from "../supabase/providers";

/**
 * The real env module reads process.env once at import, and the test runner
 * has no .env.local. Left alone, every case here would short-circuit on
 * `isConfigured()` and pass without the code under test ever running.
 */
const env = vi.hoisted(() => ({ url: "", key: "" }));

vi.mock("../supabase/env", () => ({
  get SUPABASE_URL() {
    return env.url;
  },
  get SUPABASE_KEY() {
    return env.key;
  },
  isConfigured: () => env.url.length > 0 && env.key.length > 0,
}));

function answer(body: unknown, ok = true) {
  return vi.fn().mockResolvedValue({ ok, json: async () => body } as unknown as Response);
}

beforeEach(() => {
  env.url = "https://project.supabase.co";
  env.key = "sb_publishable_test";
  resetProviderCache();
});

afterEach(() => {
  resetProviderCache();
  vi.unstubAllGlobals();
});

describe("enabled sign-in providers", () => {
  it("reports only the providers the project has switched on", async () => {
    const fetcher = answer({ external: { google: false, email: true, github: true } });
    vi.stubGlobal("fetch", fetcher);

    const on = await enabledProviders();

    expect(fetcher).toHaveBeenCalledTimes(1);
    expect(on.has("email")).toBe(true);
    expect(on.has("github")).toBe(true);
    // The case that sent people to a raw JSON error page.
    expect(on.has("google")).toBe(false);
  });

  it("sends the publishable key, which the endpoint requires", async () => {
    const fetcher = answer({ external: {} });
    vi.stubGlobal("fetch", fetcher);

    await enabledProviders();

    const [url, init] = fetcher.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://project.supabase.co/auth/v1/settings");
    expect((init.headers as Record<string, string>).apikey).toBe("sb_publishable_test");
  });

  it("asks once however many buttons ask it", async () => {
    const fetcher = answer({ external: { google: true } });
    vi.stubGlobal("fetch", fetcher);

    await Promise.all([enabledProviders(), enabledProviders(), enabledProviders()]);

    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("treats a paused or unreachable project as nothing enabled", async () => {
    const fetcher = vi.fn().mockRejectedValue(new TypeError("fetch failed"));
    vi.stubGlobal("fetch", fetcher);

    expect((await enabledProviders()).size).toBe(0);
    expect(fetcher).toHaveBeenCalledTimes(1);
  });

  it("treats an error response as nothing enabled", async () => {
    vi.stubGlobal("fetch", answer({ msg: "no" }, false));
    expect((await enabledProviders()).size).toBe(0);
  });

  it("survives a body shaped differently than expected", async () => {
    vi.stubGlobal("fetch", answer({ unexpected: true }));
    expect((await enabledProviders()).size).toBe(0);
  });

  it("ignores non-boolean truthy values rather than trusting them", async () => {
    // Supabase sends booleans. Anything else is a shape change, not consent.
    vi.stubGlobal("fetch", answer({ external: { google: "yes", email: 1 } }));
    expect((await enabledProviders()).size).toBe(0);
  });

  it("asks nothing at all when there is no backend configured", async () => {
    env.url = "";
    env.key = "";
    const fetcher = answer({ external: { google: true } });
    vi.stubGlobal("fetch", fetcher);

    expect((await enabledProviders()).size).toBe(0);
    expect(fetcher).not.toHaveBeenCalled();
  });
});
