"use client";

import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

import { Locale, translate } from "@/lib/i18n";

export function RegisterForm({ locale }: { locale: Locale }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const t = (key: Parameters<typeof translate>[1]) =>
    translate(locale, key);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email")).toLowerCase();
    const password = String(form.get("password"));

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(form.get("name")),
          email,
          password,
        }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(
          data.error === "ACCOUNT_EXISTS"
            ? t("accountExists")
            : t("createFailed"),
        );
        setLoading(false);
        return;
      }

      await signIn("credentials", {
        email,
        password,
        callbackUrl: "/notes",
      });
    } catch {
      setError(t("createFailed"));
      setLoading(false);
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <label>
        {t("name")}
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          minLength={1}
          maxLength={80}
        />
      </label>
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
          autoComplete="new-password"
          required
          minLength={8}
          maxLength={128}
        />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button className="button primary" disabled={loading} type="submit">
        {loading ? t("creating") : t("register")}
      </button>
    </form>
  );
}
