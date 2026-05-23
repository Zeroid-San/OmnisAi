import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 py-24 text-slate-900 dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto w-full max-w-4xl rounded-[40px] border border-slate-200/80 bg-white/95 p-10 shadow-panel backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/90">
        <div className="space-y-6 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">OmnisAI</p>
          <h1 className="text-5xl font-semibold tracking-tight text-slate-950 dark:text-slate-50">AI-first chat and admin workspace</h1>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400">
            A premium, minimalist experience inspired by ChatGPT and Gemini. Sign in to manage AI chat sessions, bug reports, and admin controls.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link href="/login" className="inline-flex items-center justify-center rounded-3xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400">
              Get started
            </Link>
            <Link href="/chat" className="inline-flex items-center justify-center rounded-3xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-900">
              Explore chat
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
