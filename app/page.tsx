import { StickyNote } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { auth } from "@/auth";

export default async function Home() {
  const session = await auth();
  if (session?.user) redirect("/notes");

  return (
    <main className="landing">
      <nav className="landing-nav">
        <Link className="brand" href="/">
          <span className="brand-mark">
            <StickyNote size={19} />
          </span>
          <span>Paperly</span>
        </Link>
        <Link className="button secondary" href="/login">
          Log in
        </Link>
      </nav>
      <section className="hero">
        <div className="hero-glow" />
        <p className="eyebrow">Your thoughts, in one quiet place</p>
        <h1>
          Write freely.
          <br />
          <em>Remember easily.</em>
        </h1>
        <p className="hero-copy">
          Private notes with fast search, multilingual support, and a calm
          workspace that adapts to you.
        </p>
        <div className="hero-actions">
          <Link className="button primary large" href="/register">
            Create your account
          </Link>
          <Link className="text-link" href="/login">
            I already have an account
          </Link>
        </div>
      </section>
      <section className="feature-strip">
        <div>
          <strong>Private by design</strong>
          <span>Your notes are visible only to you.</span>
        </div>
        <div>
          <strong>Search instantly</strong>
          <span>Find anything by title or content.</span>
        </div>
        <div>
          <strong>Made for you</strong>
          <span>Light or dark, in your language.</span>
        </div>
      </section>
    </main>
  );
}
