import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import manifest from "@/public/manifest.json";
import type { Asset } from "@/lib/assets";

const client = new Anthropic();

const assets: Asset[] = manifest.assets as Asset[];

const SYSTEM_PROMPT = `You are a smart, helpful brand asset librarian. You help designers and marketers find the right asset quickly.

Here is the complete list of available brand assets:
${assets
  .map(
    (a) =>
      `[ID:${a.id}] "${a.name}" | Type: ${a.type} | Tags: ${a.tags.join(", ")} | Format: ${a.fileType} | Description: ${a.description}`
  )
  .join("\n")}

When the user describes what they need, analyze their request and:
1. Return the IDs of the 1-5 most relevant assets (ordered by relevance, best match first)
2. Write a brief, warm, helpful message explaining your picks (1-2 sentences, conversational tone)
3. If what they need doesn't exist, acknowledge it and suggest the closest alternative

Respond ONLY with valid JSON in this exact format:
{
  "ids": [array of asset IDs as numbers, best match first],
  "message": "brief conversational explanation"
}

Matching guidelines:
- "dark background" → look for reversed/white/dark variants
- "social media" → logo, banner, social types
- "print" → print-ready PDFs, business cards
- "web" → banners, templates, icons
- Match both explicit type mentions and implied use cases
- Be specific about why each asset fits their need`;

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json({ error: "Query is required" }, { status: 400 });
    }

    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 512,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: query.trim() }],
    });

    const text =
      message.content[0].type === "text" ? message.content[0].text : "{}";

    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    return NextResponse.json({
      ids: Array.isArray(parsed.ids) ? parsed.ids : [],
      message: parsed.message ?? null,
    });
  } catch (err) {
    console.error("[/api/search]", err);
    return NextResponse.json(
      { error: "Search failed. Please try again." },
      { status: 500 }
    );
  }
}
