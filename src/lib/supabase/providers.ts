/**
 * Which sign-in providers this Supabase project actually has switched on.
 *
 * Rendering a "Continue with Google" button for a project where Google is not
 * enabled is worse than having no button at all: Supabase answers the
 * authorize request with `{"code":400,...,"provider is not enabled"}`, and
 * because signing in is a full-page navigation, the visitor is left looking at
 * raw JSON on a Supabase domain with no way back.
 *
 * So the project is asked. Supabase publishes its enabled providers at
 * /auth/v1/settings, which is readable with the publishable key and sends
 * permissive CORS headers. The upshot is that enabling Google in the Supabase
 * dashboard makes the button appear on its own, with no code change and no
 * redeploy -- and disabling it makes the button go away again rather than
 * becoming a trap.
 */

import { SUPABASE_KEY, SUPABASE_URL, isConfigured } from "./env";

export type ProviderState = "unknown" | "enabled" | "disabled";

/** One request per page load, shared by every caller. */
let inflight: Promise<ReadonlySet<string>> | null = null;

export function enabledProviders(): Promise<ReadonlySet<string>> {
  inflight ??= load();
  return inflight;
}

async function load(): Promise<ReadonlySet<string>> {
  if (!isConfigured()) return new Set();
  try {
    const res = await fetch(`${SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: SUPABASE_KEY },
      // The answer changes only when the project's settings change, so it is
      // worth caching, but not worth holding a stale copy for long.
      cache: "no-store",
    });
    if (!res.ok) return new Set();
    const body: unknown = await res.json();
    const external = (body as { external?: Record<string, unknown> }).external;
    if (!external) return new Set();
    return new Set(
      Object.entries(external)
        .filter(([, on]) => on === true)
        .map(([name]) => name),
    );
  } catch {
    // Offline, or the project is paused. Treated the same as "nothing is
    // enabled": the email form stays, and reports its own failure in place.
    return new Set();
  }
}

/** Exported for tests, which need each case to start from a clean slate. */
export function resetProviderCache(): void {
  inflight = null;
}
