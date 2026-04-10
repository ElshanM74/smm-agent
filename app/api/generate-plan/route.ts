import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: Request) {
  const body = await request.json();
  const { brand, industry, goal, audience, duration, platforms, budget, competitors } = body;

  const prompt = `You are an expert social media marketing strategist. Create a comprehensive, actionable ${duration} social media marketing plan for the following brand:

**Brand:** ${brand}
**Industry:** ${industry}
**Primary Goal:** ${goal}
**Target Audience:** ${audience || "General audience"}
**Platforms:** ${platforms.join(", ")}
**Monthly Budget:** ${budget || "Not specified"}
**Main Competitors:** ${competitors || "Not specified"}

Please provide a detailed marketing plan with the following sections:

1. **Executive Summary** — Overview of the strategy and key objectives

2. **Target Audience Analysis** — Detailed persona breakdown, pain points, interests, and behavior

3. **Platform Strategy** — Tailored approach for each platform (${platforms.join(", ")}) including:
   - Content mix and formats
   - Posting frequency and best times
   - Platform-specific tactics

4. **Content Pillars** — 4-5 core content themes with examples

5. **Content Calendar Framework** — Weekly posting schedule with content types

6. **Hashtag Strategy** — Platform-specific hashtag recommendations

7. **Growth Tactics** — Specific tactics to grow followers and engagement

8. **Key Metrics & KPIs** — What to measure and target benchmarks

9. **Competitor Positioning** — How to differentiate from competitors

10. **30-Day Quick Wins** — Immediate actions to start seeing results

Format with clear sections, bullet points, and specific, actionable recommendations.`;

  const stream = await client.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 4096,
    messages: [{ role: "user", content: prompt }],
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
          controller.enqueue(encoder.encode(chunk.delta.text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Transfer-Encoding": "chunked" },
  });
}
