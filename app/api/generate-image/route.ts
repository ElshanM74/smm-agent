import OpenAI from "openai";

const platformSizes: Record<string, "1024x1024" | "1024x1792" | "1792x1024"> = {
  instagram: "1024x1024",
  x: "1792x1024",
  linkedin: "1792x1024",
};

export async function POST(request: Request) {
  const { prompt, platform } = await request.json();

  if (!process.env.OPENAI_API_KEY) {
    return Response.json({ error: "OpenAI API key not configured" }, { status: 500 });
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const enhancedPrompt = `${prompt}. High quality, professional, suitable for social media marketing. No text overlays.`;

  const response = await openai.images.generate({
    model: "dall-e-3",
    prompt: enhancedPrompt,
    n: 1,
    size: platformSizes[platform] || "1024x1024",
    quality: "standard",
  });

  const url = response.data?.[0]?.url;
  if (!url) {
    return Response.json({ error: "No image generated" }, { status: 500 });
  }

  return Response.json({ url });
}
