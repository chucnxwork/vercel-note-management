"use client";

import { signIn } from "next-auth/react";

import { Locale, translate } from "@/lib/i18n";

export function GoogleButton({
  locale,
  callbackUrl = "/notes",
}: {
  locale: Locale;
  callbackUrl?: string;
}) {
  return (
    <button
      className="button google"
      onClick={() => signIn("google", { callbackUrl })}
      type="button"
    >
      <span aria-hidden="true" className="google-mark">
        G
      </span>
      {translate(locale, "continueGoogle")}
    </button>
  );
}
