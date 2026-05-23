import { NextResponse } from "next/server";
import { generateObject } from "@vercel/ai";
import { z } from "zod";

const bugSchema = z.object({
  title: z.string().min(5),
  correctedReport: z.string().min(10),
  category: z.enum(["UI", "Logic", "Performance", "Other"])
});

export async function POST(request: Request) {
  const { text } = await request.json();

  const result = await generateObject({
    model: process.env.OPENAI_API_KEY ? "gpt-4.1" : "gpt-3.5-turbo",
    input: `Please rewrite the following bug report with correct grammar, create a concise title, and categorize it into one of [UI, Logic, Performance, Other]. Return JSON only with keys title, correctedReport, category.\n\n${text}`,
    output_schema: {
      title: { type: "string" },
      correctedReport: { type: "string" },
      category: { type: "string" }
    }
  });

  const parsed = bugSchema.safeParse(result);
  if (!parsed.success) {
    return NextResponse.json({ error: "Unable to parse bug report." }, { status: 500 });
  }

  return NextResponse.json(parsed.data);
}
