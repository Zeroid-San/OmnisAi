import { UserHeader } from "@/components/layout/UserHeader";
import { BugReportForm } from "@/components/bug-report/BugReportForm";

interface ChatShellProps {
  user: { id?: string; username?: string; avatar_url?: string; role?: string } | null;
  children: React.ReactNode;
}

export function ChatShell({ user, children }: ChatShellProps) {
  return (
    <div className="grid min-h-screen grid-cols-1 gap-6 px-4 py-6 lg:grid-cols-[320px_1fr] lg:px-8 xl:grid-cols-[300px_1fr]">
      <aside className="space-y-6 rounded-[32px] border border-slate-200/80 bg-white/95 p-6 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">Chats</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950 dark:text-slate-50">Conversations</h2>
          </div>
          <button className="rounded-3xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">
            New chat
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-950/70">
          <input
            type="search"
            placeholder="Search chats"
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
          <p className="font-medium text-slate-900 dark:text-slate-100">Recent</p>
          <div className="rounded-3xl bg-slate-50 p-4 dark:bg-slate-950/70">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">AI product launch</p>
            <p className="mt-1 text-xs">Latest chat from last session</p>
          </div>
        </div>

        <div className="rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 text-sm text-slate-700 shadow-sm dark:border-slate-700/80 dark:bg-slate-950/80 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-slate-50">Bug report</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Submit issues quickly and confirm AI fixes before saving.</p>
          <BugReportForm />
        </div>
      </aside>

      <section className="space-y-6">
        <UserHeader user={user} />
        {children}
      </section>
    </div>
  );
}
