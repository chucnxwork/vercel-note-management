"use client";

import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

import { Locale, translate } from "@/lib/i18n";

export function LoginForm({
  locale,
  callbackUrl,
}: {
  locale: Locale;
  callbackUrl: string;
}) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const t = (key: Parameters<typeof translate>[1]) =>
    translate(locale, key);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const result = await signIn("credentials", {
        email: String(form.get("email")),
        password: String(form.get("password")),
        redirect: false,
      });

      if (result?.error) {
        setError(t("invalidCredentials"));
        return;
      }

      window.location.assign(callbackUrl);
    } catch {
      setError(t("error"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>
        {t("email")}
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={255}
        />
      </label>
      <label>
        {t("password")}
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          maxLength={128}
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button className="button primary" disabled={loading} type="submit">
        {loading ? t("signingIn") : t("login")}
      </button>
    </form>
  );
}
