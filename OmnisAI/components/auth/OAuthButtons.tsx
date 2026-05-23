"use client";

import Link from "next/link";

const providers = [
  { name: "Google", href: "/api/auth/oauth/google" },
  { name: "GitHub", href: "/api/auth/oauth/github" },
  { name: "GitLab", href: "/api/auth/oauth/gitlab" }
];

export function OAuthButtons() {
  return (
    <div className="grid gap-3">
      {providers.map((provider) => (
        <Link
          key={provider.name}
          href={provider.href}
          className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900"
        >
          Continue with {provider.name}
        </Link>
      ))}
    </div>
  );
}
