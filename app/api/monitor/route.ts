import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request: Request) {
  const { type, name, keyword } = await request.json();

  let prompt = "";

  if (type === "competitor") {
    prompt = `You are a social media competitive intelligence analyst. Provide a strategic analysis of the brand/competitor "${name}" on social media.

Include:
1. **Likely Content Strategy** — What types of content they probably post based on their industry
2. **Engagement Tactics** — How they likely drive engagement
3. **Strengths to Learn From** — What they probably do well
4. **Gaps & Opportunities** — Weaknesses you could exploit
5. **Recommended Counter-Strategy** — 3 specific actions to outperform them

Be specific, actionable, and strategic. Keep it concise (under 400 words).`;
  } else {
    prompt = `Analyze the social media trend "${keyword}" and provide insights on:
1. Why it's trending
2. How brands can leverage it
3. Content ideas to tap into this trend
4. Risks to be aware of

Be concise and actionable.`;
  }

  const stream = await client.messages.stream({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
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
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
