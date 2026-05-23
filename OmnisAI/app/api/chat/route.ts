import { NextResponse } from "next/server";
import { createClient } from "@vercel/ai";

const client = createClient({
  api: {
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    }
  }
});

export async function POST(req: Request) {
  const body = await req.json();
  const model = body.model || "gpt-4o";
  const userInput = body.input || "";

  const response = await client.generate({
    model,
    input: [
      {
        role: "user",
        content: userInput
      }
    ]
  });

  return NextResponse.json(response);
}
