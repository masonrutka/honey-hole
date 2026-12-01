import { describe, expect, it } from "vitest";

import { readNext, safeNext } from "../signinNext";

describe("sign-in return path", () => {
  it("keeps ordinary same-origin paths", () => {
    expect(safeNext("/lake/762400")).toBe("/lake/762400");
    expect(readNext(encodeURIComponent("/lake/762400"))).toBe("/lake/762400");
  });

  it("survives a value the framework already decoded", () => {
    // A path with no literal % decodes to itself, so double-decoding is safe.
    expect(readNext("/lake/762400")).toBe("/lake/762400");
  });

  it("keeps a query string on the remembered page", () => {
    expect(readNext(encodeURIComponent("/lake/762400?species=walleye")))
      .toBe("/lake/762400?species=walleye");
  });

  it("refuses to forward off-site", () => {
    // An authenticated visitor redirected off-site is a real open redirect.
    expect(safeNext("https://evil.example.com")).toBe("/");
    expect(safeNext("//evil.example.com")).toBe("/");
    expect(readNext(encodeURIComponent("//evil.example.com"))).toBe("/");
    expect(readNext("https%3A%2F%2Fevil.example.com")).toBe("/");
  });

  it("falls back home for anything missing or unparseable", () => {
    expect(safeNext(null)).toBe("/");
    expect(safeNext("")).toBe("/");
    expect(readNext(undefined)).toBe("/");
    expect(readNext("%E0%A4%A")).toBe("/"); // malformed, decodeURIComponent throws
  });
});
