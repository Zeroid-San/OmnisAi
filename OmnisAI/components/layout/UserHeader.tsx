"use client";

import { useState } from "react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { BYOKModal } from "@/components/theme/BYOKModal";
import { signOut } from "@/lib/authClient";

interface UserHeaderProps {
  user: { username?: string; avatar_url?: string; role?: string } | null;
}

export function UserHeader({ user }: UserHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 rounded-[32px] border border-slate-200/80 bg-white/95 p-6 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src={user?.avatar_url || "/avatar-placeholder.png"}
            alt={user?.username || "User avatar"}
            className="h-14 w-14 rounded-full object-cover border border-slate-200 dark:border-slate-700"
          />
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Signed in as</p>
            <h1 className="text-2xl font-semibold text-slate-950 dark:text-slate-50">{user?.username || "Guest user"}</h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            <span>⚙️</span> Settings
          </button>
          <button
            type="button"
            onClick={async () => await signOut()}
            className="inline-flex items-center gap-2 rounded-3xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            <span>🚪</span> Logout
          </button>
        </div>
      </div>

      <div className="grid gap-4 rounded-[24px] bg-slate-50 p-4 text-sm text-slate-600 dark:bg-slate-950/70 dark:text-slate-300">
        <p className="font-medium text-slate-900 dark:text-slate-100">Quick controls</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            Bring Your Own Key
          </button>
        </div>
      </div>

      <BYOKModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
