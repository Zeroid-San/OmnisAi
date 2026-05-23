import { NextResponse } from "next/server";

const allowedProviders = ["google", "github", "gitlab"];

export async function GET(request: Request, { params }: { params: { provider: string } }) {
  const provider = params.provider.toLowerCase();
  if (!allowedProviders.includes(provider)) {
    return NextResponse.json({ error: "Unsupported OAuth provider." }, { status: 400 });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const redirectTo = `${process.env.NEXTAUTH_URL}/chat`;
  const authUrl = `${supabaseUrl}/auth/v1/authorize?provider=${provider}&redirect_to=${encodeURIComponent(redirectTo)}`;

  return NextResponse.redirect(authUrl);
}
