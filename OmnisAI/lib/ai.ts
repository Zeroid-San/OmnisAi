import { createClient } from "@vercel/ai";

export const aiClient = createClient({
  api: {
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    }
  }
});

export async function generateBugProposal(text: string) {
  return await aiClient.generateObject({
    model: process.env.OPENAI_API_KEY ? "gpt-4.1" : "gpt-3.5-turbo",
    input: `Classify and rewrite this bug report into title, corrected text, and category from [UI, Logic, Performance, Other]. Output valid JSON only.\n\nText: ${text}`,
    output_schema: {
      title: {
        type: "string",
        description: "Short title for the issue."
      },
      correctedReport: {
        type: "string",
        description: "Improved bug report text."
      },
      category: {
        type: "string",
        description: "Bug category"
      }
    }
  });
}
