"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CaptchaSwitcher } from "@/components/auth/CaptchaSwitcher";
import { OAuthButtons } from "@/components/auth/OAuthButtons";

export default function LoginPage() {
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/auth/login", {
      method: "POST",
      body: formData
    });

    if (response.ok) {
      router.push("/chat");
      return;
    }

    const data = await response.json();
    setErrorMessage(data?.error || "Unable to sign in.");
    setSubmitting(false);
  }

  return (
    <div>
      <div className="mb-8 space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Secure AI workspace</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 dark:text-slate-50">Welcome back</h1>
        <p className="mx-auto max-w-xl text-sm text-slate-600 dark:text-slate-400">
          Sign in to continue to your private OmnisAI chat dashboard, bug reports, and admin controls.
        </p>
      </div>

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="grid gap-4">
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <span>Email</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <span>Password</span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              required
            />
          </label>
        </div>

        <CaptchaSwitcher />

        {errorMessage && <p className="text-sm text-rose-600">{errorMessage}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-3xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Signing in..." : "Sign in"}
        </button>
      </form>

      <div className="my-8 flex items-center gap-3 text-sm text-slate-400">
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
        <span>or continue with</span>
        <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
      </div>

      <OAuthButtons />

      <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
        New to OmnisAI?{' '}
        <Link href="/signup" className="font-medium text-sky-600 hover:underline dark:text-sky-400">
          Create an account
        </Link>
      </p>
    </div>
  );
}
