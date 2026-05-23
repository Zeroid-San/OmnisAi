import { getCurrentUser } from "@/lib/auth";

export default async function AdminPage() {
  const user = await getCurrentUser({ includeRole: true });

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 lg:px-8">
      <div className="space-y-8">
        <div className="rounded-[32px] border border-slate-200/80 bg-white/95 p-8 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">Admin Dashboard</p>
              <h1 className="mt-2 text-3xl font-semibold text-slate-950 dark:text-slate-50">Global app control</h1>
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              Role: {user?.role ?? "visitor"}
            </div>
          </div>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Monitor AI usage, manage API keys, and control global sound & feature settings in a single view.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-[32px] border border-slate-200/80 bg-white/95 p-6 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">Global API usage</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Overview of AI request volume, cost, and environment keys.</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-slate-950/50">
                <p className="text-sm text-slate-500 dark:text-slate-400">OpenAI requests</p>
                <p className="mt-1 text-3xl font-semibold text-slate-950 dark:text-slate-50">1.2k</p>
              </div>
              <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-slate-950/50">
                <p className="text-sm text-slate-500 dark:text-slate-400">Anthropic requests</p>
                <p className="mt-1 text-3xl font-semibold text-slate-950 dark:text-slate-50">580</p>
              </div>
            </div>
          </section>

          <section className="rounded-[32px] border border-slate-200/80 bg-white/95 p-6 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-100">Sound & notification settings</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Toggle global audio notifications for chat responses and alerts.</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between rounded-3xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-700/70 dark:bg-slate-950/50">
                <div>
                  <p className="font-medium text-slate-950 dark:text-slate-50">UI notification sounds</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Enable or disable audio feedback across the app.</p>
                </div>
                <button className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950">
                  Toggle
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
