import { NextResponse } from "next/server";
import { createServerComponentSupabaseClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const supabase = createServerComponentSupabaseClient({ cookies });
  const {
    data: { session },
    error: sessionError
  } = await supabase.auth.getSession();

  if (sessionError || !session?.user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const { openAIKey, anthropicKey } = await request.json();
  const { error } = await supabase
    .from("profiles")
    .update({ api_keys: { openai: openAIKey, anthropic: anthropicKey } })
    .eq("id", session.user.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
