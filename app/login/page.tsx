import { StickyNote } from "lucide-react";
import Link from "next/link";

import { GoogleButton } from "@/components/google-button";
import { LoginForm } from "@/components/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const params = await searchParams;
  const callbackUrl =
    params.callbackUrl?.startsWith("/") &&
    !params.callbackUrl.startsWith("//")
      ? params.callbackUrl
      : "/notes";

  return (
    <main className="auth-page">
      <Link className="brand auth-brand" href="/">
        <span className="brand-mark">
          <StickyNote size={19} />
        </span>
        <span>Paperly</span>
      </Link>
      <section className="auth-card">
        <div className="auth-heading">
          <p className="eyebrow">Welcome back</p>
          <h1>Sign in to your notes</h1>
          <p>Continue where you left off.</p>
        </div>
        <GoogleButton locale="en" callbackUrl={callbackUrl} />
        <div className="divider">
          <span>or</span>
        </div>
        <LoginForm locale="en" callbackUrl={callbackUrl} />
        <p className="auth-switch">
          New here? <Link href="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
