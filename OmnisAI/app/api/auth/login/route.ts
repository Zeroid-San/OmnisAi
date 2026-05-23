import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await request.json()
    : Object.fromEntries(await request.formData());

  const { email, password } = data as { email?: string; password?: string };
  const { error } = await supabase.auth.signInWithPassword({
    email: String(email),
    password: String(password)
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
  return NextResponse.json({ success: true });
}
