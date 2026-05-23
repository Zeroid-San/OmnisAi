import { ChatInterface } from "@/components/chat/ChatInterface";

export default function ChatPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1500px] flex-col gap-6 px-4 py-6 lg:px-8">
      <div className="rounded-[32px] border border-slate-200/80 bg-white/90 p-6 shadow-panel dark:border-slate-700/80 dark:bg-slate-900/90">
        <ChatInterface />
      </div>
    </main>
  );
}
