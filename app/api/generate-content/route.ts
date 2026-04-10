import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const platformRules: Record<string, string> = {
  instagram: "Instagram (max 2200 chars, use emojis, 5-30 hashtags, line breaks for readability, hook in first line)",
  x: "X/Twitter (max 280 characters, punchy and direct, 1-3 hashtags max, no filler words)",
  linkedin: "LinkedIn (professional tone, 1300-2000 chars ideal, minimal hashtags 3-5, storytelling format, no excessive emojis)",
};

export async function POST(request: Request) {
  const body = await request.json();
  const { topic, tone, contentType, brand, keywords, platform } = body;

  const prompt = `You are an expert social media copywriter. Generate optimized content for ${platformRules[platform] || platform}.

**Topic:** ${topic}
**Content Type:** ${contentType}
**Tone:** ${tone}
**Brand:** ${brand || "Not specified"}
**Keywords:** ${keywords || "Not specified"}

Return ONLY a valid JSON object (no markdown, no code blocks) with exactly these fields:
{
  "caption": "The full post caption optimized for the platform",
  "hashtags": "Space-separated hashtags",
  "imagePrompt": "A detailed DALL-E image generation prompt for a visual that would complement this post (describe style, composition, colors, mood)"
}

Rules:
- caption: Platform-optimized, engaging, ${tone} tone. Include emojis where appropriate for ${platform}.
- hashtags: ${platform === "x" ? "1-3 hashtags only" : platform === "linkedin" ? "3-5 professional hashtags" : "15-25 relevant hashtags"}
- imagePrompt: Detailed, specific visual prompt. Include style (photorealistic/illustration/etc), colors, composition.`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content[0].type === "text" ? message.content[0].text : "";

  try {
    const json = JSON.parse(text);
    return Response.json(json);
  } catch {
    // Try to extract JSON from the response
    const match = text.match(/\{[\s\S]*\}/);
    if (match) {
      try {
        return Response.json(JSON.parse(match[0]));
      } catch {
        // fall through
      }
    }
    return Response.json(
      { caption: text, hashtags: "", imagePrompt: "A professional social media post visual" },
      { status: 200 }
    );
  }
}
