"use client";

import { useState } from "react";
import { useChat } from "@vercel/ai-react";

const MODELS = [
  { value: "gpt-4o", label: "GPT-4o" },
  { value: "claude-3.5", label: "Claude 3.5" },
  { value: "gemini-1.5-pro", label: "Gemini 1.5 Pro" }
];

export function ChatInterface() {
  const [model, setModel] = useState("gpt-4o");
  const { messages, input, handleInputChange, handleSubmit, isLoading, setInput } = useChat({
    api: "/api/chat",
    body: { model }
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-[32px] border border-slate-200/80 bg-slate-50 p-6 dark:border-slate-700/80 dark:bg-slate-950/80">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">AI module</p>
            <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">Multi-model chat</h2>
          </div>
          <select
            value={model}
            onChange={(event) => setModel(event.target.value)}
            className="w-full max-w-xs rounded-3xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none shadow-sm focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {MODELS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">Streamed AI responses powered by the Vercel AI SDK with a clean Gemini-inspired conversation layout.</p>
      </div>

      <div className="rounded-[32px] border border-slate-200/80 bg-white/95 p-6 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`rounded-3xl p-4 ${message.role === "user" ? "bg-slate-100 text-slate-900 dark:bg-slate-950/80 dark:text-slate-100" : "bg-slate-900 text-slate-50 dark:bg-slate-800/90"}`}
            >
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">{message.role}</p>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-6">{message.content}</p>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4 sm:flex-row">
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Ask anything, describe your bug, or refine your prompt..."
            className="min-h-[56px] flex-1 rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="inline-flex h-14 items-center justify-center rounded-3xl bg-slate-950 px-6 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {isLoading ? "Streaming..." : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
}
