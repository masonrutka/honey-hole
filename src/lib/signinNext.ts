/**
 * Remembering which page to return to after signing in.
 *
 * This deliberately does NOT travel in the redirect URL. Supabase matches
 * redirect destinations against an exact allow-list, and a query string makes
 * the URL stop matching -- so `/auth/callback?next=/lake/762400` is rejected
 * and the whole sign-in silently falls back to the Site URL. The destination
 * we hand Supabase therefore has to be one constant string per environment.
 *
 * A cookie carries it instead. SameSite=Lax is exactly right here: the journey
 * back is a top-level GET navigation from a link in an email client, which Lax
 * permits, while still refusing to send the cookie on cross-site subrequests.
 */

const COOKIE = "hh_signin_next";

/** Ten minutes: longer than any sign-in takes, short enough to be forgotten. */
const MAX_AGE = 600;

/**
 * Only ever a path on this site. `next` originates in a URL, and a sign-in
 * that forwards to another origin once the session exists is an open redirect
 * with an authenticated victim.
 */
export function safeNext(value: string | null | undefined): string {
  if (!value) return "/";
  if (!value.startsWith("/")) return "/";
  // "//evil.com" is protocol-relative and leaves the site.
  if (value.startsWith("//")) return "/";
  return value;
}

/** Called in the browser, just before handing off to Supabase. */
export function rememberNext(path: string): void {
  try {
    document.cookie = `${COOKIE}=${encodeURIComponent(safeNext(path))}; path=/; max-age=${MAX_AGE}; SameSite=Lax`;
  } catch {
    // Cookies blocked. Sign-in still works; it just lands on the home page.
  }
}

/**
 * Read the remembered path back out of a cookie value.
 *
 * The value was percent-encoded on the way in, because a path may contain
 * characters a cookie may not. Decoding is defensive: whether or not the
 * framework already decoded it, a path without a literal "%" survives being
 * decoded twice unchanged, and anything that does not survive falls back to
 * the home page rather than throwing.
 */
export function readNext(raw: string | null | undefined): string {
  if (!raw) return "/";
  try {
    return safeNext(decodeURIComponent(raw));
  } catch {
    return safeNext(raw);
  }
}

export const NEXT_COOKIE = COOKIE;
