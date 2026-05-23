"use server";

import { generateObject } from "@vercel/ai";
import { z } from "zod";

const bugSchema = z.object({
  title: z.string().min(5),
  correctedReport: z.string().min(10),
  category: z.enum(["UI", "Logic", "Performance", "Other"])
});

export async function reviewBug(formData: FormData) {
  const text = String(formData.get("text") ?? "");
  const result = await generateObject({
    model: process.env.OPENAI_API_KEY ? "gpt-4.1" : "gpt-3.5-turbo",
    input: `Rewrite this bug report with correct grammar, create a concise title, and categorize it into one of [UI, Logic, Performance, Other]. Return valid JSON only.\n\n${text}`,
    output_schema: {
      title: { type: "string" },
      correctedReport: { type: "string" },
      category: { type: "string" }
    }
  });

  const parsed = bugSchema.safeParse(result);
  if (!parsed.success) {
    throw new Error("Unable to parse bug report. Please try again.");
  }

  return parsed.data;
}
