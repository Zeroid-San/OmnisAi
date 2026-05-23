import "../globals.css";
import { ChatShell } from "@/components/layout/ChatShell";
import { getCurrentUser } from "@/lib/auth";

export default async function ChatLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950">
      <ChatShell user={user}>{children}</ChatShell>
    </div>
  );
}
