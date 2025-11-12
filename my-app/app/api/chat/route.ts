import { google } from "@ai-sdk/google";
import { convertToModelMessages, streamText } from "ai";

// 👇 Add this line here (after imports)
console.log("Google API Key:", process.env.GOOGLE_GENERATIVE_AI_API_KEY);

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();
  const result = streamText({
    model: google("gemini-2.0-flash"),
    messages: convertToModelMessages(messages),
  });
  return result.toUIMessageStreamResponse();
}
