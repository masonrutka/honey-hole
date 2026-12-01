import { NextResponse } from "next/server";

import { cookies } from "next/headers";

import { supabaseServer } from "@/lib/supabase/server";
import { NEXT_COOKIE, readNext } from "@/lib/signinNext";

/**
 * Where Google and the emailed sign-in links land.
 *
 * Two shapes arrive here. OAuth and PKCE magic links carry a `code` to be
 * exchanged for a session; the older email templates carry `token_hash` and
 * `type` instead. Both are handled so that changing an email template in the
 * Supabase dashboard cannot quietly break sign-in.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const tokenHash = url.searchParams.get("token_hash");
  const type = url.searchParams.get("type");

  // The page to return to rides in a cookie, not the query string: Supabase
  // matches redirect destinations exactly, so a `?next=` here would stop this
  // URL matching the allow-list and silently divert the whole sign-in to the
  // Site URL. readNext keeps it a same-origin path -- forwarding an
  // authenticated visitor off-site would be a genuine open redirect.
  const store = await cookies();
  const next = readNext(store.get(NEXT_COOKIE)?.value);
  store.delete(NEXT_COOKIE);

  const supabase = await supabaseServer();
  if (!supabase) {
    return NextResponse.redirect(new URL("/signin?error=unconfigured", url.origin));
  }

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
    return NextResponse.redirect(new URL("/signin?error=expired", url.origin));
  }

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type: type as "magiclink" | "email" | "signup" | "recovery",
      token_hash: tokenHash,
    });
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
    return NextResponse.redirect(new URL("/signin?error=expired", url.origin));
  }

  return NextResponse.redirect(new URL("/signin?error=missing", url.origin));
}
