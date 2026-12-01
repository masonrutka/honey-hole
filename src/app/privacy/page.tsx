import type { Metadata } from "next";
import Link from "next/link";
import BackLink from "@/components/BackLink";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Honey Hole stores, what stays on your device, and who else is involved.",
};

/** Kept in one place so the page cannot drift from the date it claims. */
const UPDATED = "1 December 2026";

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 space-y-6">
      <nav className="text-[11px] uppercase tracking-[0.16em] text-muted">
        <BackLink href="/" />
      </nav>
      <p className="text-[11px] uppercase tracking-[0.2em] text-accent">
        Plain English
      </p>
      <h1 className="display mt-3 text-4xl sm:text-5xl font-semibold">Privacy</h1>

      <p className="text-muted text-pretty">
        Honey Hole is built by one person. It sells nothing, runs no advertising
        and carries no analytics or tracking of any kind. You can read every lake
        page, forecast and regulation on this site without an account, and
        without telling it anything about yourself.
      </p>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          What is stored if you make an account
        </h2>
        <ul className="mt-3 space-y-3.5 text-sm text-muted">
          <li>
            <span className="text-foreground">Your email address.</span> It is how
            you sign in. It is never shown to other people, and no part of the
            public API can return it.
          </li>
          <li>
            <span className="text-foreground">A handle.</span> If you continue
            with Google, the name on your Google account becomes your handle, and
            that is what appears on reports you post. If you sign in with an
            emailed link instead, you get an anonymous handle such as{" "}
            <span className="font-mono text-xs">angler4f2c91</span> and your
            address is never used to build it.
          </li>
          <li>
            <span className="text-foreground">Water reports you post.</span> These
            are public and attributed to your handle. That is the point of them.
            You can delete your own at any time.
          </li>
        </ul>
      </section>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          What never leaves your device
        </h2>
        <p className="mt-3 text-sm text-muted text-pretty">
          Your recently viewed lakes, your saved lakes, and the count of how many
          lakes&rsquo; reports you have read are kept in your browser&rsquo;s own
          storage. They are not sent anywhere and are not readable by this site&rsquo;s
          server. Clearing your browser data erases them.
        </p>
      </section>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          Location
        </h2>
        <p className="mt-3 text-sm text-muted text-pretty">
          Your location is requested only when you ask for the water nearest you,
          and only your browser can grant it. The coordinate is sent to this
          site&rsquo;s own search endpoint to sort lakes by distance. It is never
          written to the database and never sent to anyone else, though like any
          web request it does appear briefly in the hosting provider&rsquo;s logs.
        </p>
      </section>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          Feedback
        </h2>
        <p className="mt-3 text-sm text-muted text-pretty">
          If you send feedback, the message is stored along with the page you were
          on, and your email address if you typed one or were signed in. Feedback
          is readable only by the person who built this; the database refuses to
          return it to anybody else, including the person who wrote it.
        </p>
      </section>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          Who else is involved
        </h2>
        <ul className="mt-3 space-y-3.5 text-sm text-muted">
          <li>
            <span className="text-foreground">Vercel</span> hosts the site and
            sees ordinary web request information, including your IP address.
          </li>
          <li>
            <span className="text-foreground">Supabase</span> stores the database
            and handles signing in.
          </li>
          <li>
            <span className="text-foreground">Google</span> is involved only if
            you choose to continue with Google, and then only to confirm who you
            are and share your name and email address.
          </li>
          <li>
            <span className="text-foreground">Resend</span> delivers sign-in links
            and forwards feedback.
          </li>
          <li>
            <span className="text-foreground">Open-Meteo</span> and the{" "}
            <span className="text-foreground">Wisconsin DNR</span> supply weather
            and lake data. The server fetches from them, never your browser, so
            they never see you at all.
          </li>
        </ul>
      </section>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          Cookies
        </h2>
        <p className="mt-3 text-sm text-muted text-pretty">
          There are no advertising or tracking cookies. Signing in sets a session
          cookie, and starting a sign-in sets one short-lived cookie remembering
          which page to return you to.
        </p>
      </section>

      <section className="space-y-2 pt-4">
        <h2 className="rule-tick pt-3 text-[11px] uppercase tracking-[0.18em] text-muted">
          Deleting your things
        </h2>
        <p className="mt-3 text-sm text-muted text-pretty">
          You can delete any water report you posted. To delete your account and
          everything attached to it, ask through the{" "}
          <Link href="/feedback" className="text-accent hover:underline">
            feedback form
          </Link>{" "}
          and it will be done.
        </p>
      </section>

      <p className="pt-6 text-xs text-muted">Last updated {UPDATED}.</p>
    </div>
  );
}
