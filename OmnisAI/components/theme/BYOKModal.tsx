"use client";

import { useState } from "react";

interface BYOKModalProps {
  open: boolean;
  onClose: () => void;
}

export function BYOKModal({ open, onClose }: BYOKModalProps) {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  if (!open) return null;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setFeedback(null);

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/profile/keys", {
      method: "POST",
      body: formData
    });

    if (response.ok) {
      setFeedback("Keys saved securely.");
      setTimeout(onClose, 700);
    } else {
      const data = await response.json();
      setFeedback(data?.error || "Unable to save keys.");
    }

    setSending(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
      <div className="w-full max-w-2xl rounded-[32px] bg-white p-8 shadow-panel dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-slate-950 dark:text-slate-50">Bring Your Own Key</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Securely store your own OpenAI and Anthropic keys for direct model use.</p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
            ✕
          </button>
        </div>

        <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <span>OpenAI key</span>
            <input
              name="openAIKey"
              type="password"
              placeholder="sk-..."
              autoComplete="new-password"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>
          <label className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <span>Anthropic key</span>
            <input
              name="anthropicKey"
              type="password"
              placeholder="anthropic-..."
              autoComplete="new-password"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </label>

          {feedback && <p className="text-sm text-slate-700 dark:text-slate-300">{feedback}</p>}

          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="rounded-3xl border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-950">
              Cancel
            </button>
            <button type="submit" disabled={sending} className="rounded-3xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 disabled:cursor-not-allowed disabled:opacity-60">
              {sending ? "Saving..." : "Save keys"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
