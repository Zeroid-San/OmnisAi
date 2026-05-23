"use client";

import { FormEvent, useState, useTransition } from "react";
import { reviewBug } from "@/app/actions/bugReport";

export function BugReportForm() {
  const [text, setText] = useState("");
  const [updatedText, setUpdatedText] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const data = await reviewBug(formData);
      setUpdatedText(data.correctedReport);
      setResult(`${data.title} • Category: ${data.category}`);
      setConfirmation(true);
    });
  }

  async function handleConfirm() {
    await fetch("/api/bug-report/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correctedText: updatedText })
    });
    setConfirmation(false);
    setText("");
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleReview} className="space-y-3">
        <textarea
          name="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Describe the bug or issue you found..."
          className="w-full min-h-[110px] rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          required
        />
        <button
          type="submit"
          disabled={isPending || !text.trim()}
          className="inline-flex items-center justify-center rounded-3xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          {isPending ? "Reviewing..." : "Review and confirm"}
        </button>
      </form>

      {confirmation && (
        <div className="rounded-3xl border border-sky-200 bg-slate-50 p-4 text-sm dark:border-sky-800 dark:bg-slate-950/80">
          <p className="font-semibold text-slate-900 dark:text-slate-100">Did you mean:</p>
          <p className="mt-2 whitespace-pre-wrap text-slate-700 dark:text-slate-300">{updatedText}</p>
          <p className="mt-2 text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{result}</p>
          <button
            type="button"
            onClick={handleConfirm}
            className="mt-3 rounded-3xl bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
          >
            Confirm save
          </button>
        </div>
      )}
    </div>
  );
}
