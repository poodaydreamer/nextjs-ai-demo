import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";
import { streamText, convertToModelMessages } from "ai";

export const runtime = "edge";

export async function POST(req: Request) {
  try {
    const { messages, model = "gpt-4" } = await req.json();

    // Select the appropriate AI model
    let selectedModel;
    switch (model) {
      case "gpt-4":
        selectedModel = openai("gpt-4o");
        break;
      case "gpt-3.5":
        selectedModel = openai("gpt-3.5-turbo");
        break;
      case "claude-3":
        selectedModel = anthropic("claude-3-sonnet-20240229");
        break;
      case "claude-3-haiku":
        selectedModel = anthropic("claude-3-haiku-20240307");
        break;
      default:
        selectedModel = openai("gpt-4-turbo-preview");
    }

    const result = await streamText({
      model: selectedModel,
      messages: convertToModelMessages(messages),
      temperature: 0.7,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to process chat request",
        details: error instanceof Error ? error.message : "Unknown error",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
