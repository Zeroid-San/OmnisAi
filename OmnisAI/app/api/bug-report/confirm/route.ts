import { NextResponse } from "next/server";
import { serverSupabase } from "@/lib/serverSupabase";

export async function POST(request: Request) {
  const { correctedText } = await request.json();
  const now = new Date().toISOString();

  const { data, error } = await serverSupabase.from("bug_reports").insert([
    {
      title: correctedText.slice(0, 80),
      description: correctedText,
      category: "Other",
      inserted_at: now
    }
  ]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true, data });
}
