import { StickyNote } from "lucide-react";
import Link from "next/link";

import { GoogleButton } from "@/components/google-button";
import { RegisterForm } from "@/components/register-form";

export default function RegisterPage() {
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
          <p className="eyebrow">A quiet place for ideas</p>
          <h1>Create your account</h1>
          <p>Start writing in less than a minute.</p>
        </div>
        <GoogleButton locale="en" />
        <div className="divider">
          <span>or</span>
        </div>
        <RegisterForm locale="en" />
        <p className="auth-switch">
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </section>
    </main>
  );
}
