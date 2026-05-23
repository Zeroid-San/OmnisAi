import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "OmnisAI — Login / Signup",
  description: "Sign in or create your account to access OmnisAI."
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl rounded-[32px] border border-slate-200/80 bg-white/95 p-10 shadow-panel backdrop-blur dark:border-slate-700/80 dark:bg-slate-900/80">
        {children}
      </div>
    </div>
  );
}
