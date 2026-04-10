// Real social media publishing API
// Supports Instagram (via Meta Graph API), X (Twitter API v2), LinkedIn

interface PublishRequest {
  platform: "instagram" | "x" | "linkedin";
  caption: string;
  imageUrl?: string;
  scheduledAt?: string; // ISO string, optional
}

export async function POST(request: Request) {
  const body: PublishRequest = await request.json();
  const { platform, caption, imageUrl } = body;

  try {
    switch (platform) {
      case "x":
        return await publishToX(caption, imageUrl);
      case "linkedin":
        return await publishToLinkedIn(caption, imageUrl);
      case "instagram":
        return await publishToInstagram(caption, imageUrl);
      default:
        return Response.json({ error: "Unknown platform" }, { status: 400 });
    }
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "Publish failed" }, { status: 500 });
  }
}

async function publishToX(text: string, imageUrl?: string) {
  const token = process.env.X_ACCESS_TOKEN;
  if (!token) return Response.json({ error: "X not connected. Add X_ACCESS_TOKEN to .env.local" }, { status: 401 });

  const body: Record<string, unknown> = { text };

  // Upload media if provided
  if (imageUrl) {
    // X media upload requires v1.1 endpoint with OAuth 1.0a — simplified here
    // In production, use oauth-1.0a library for media upload
  }

  const res = await fetch("https://api.twitter.com/2/tweets", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.json();
    return Response.json({ error: err.detail || "X publish failed" }, { status: res.status });
  }

  const data = await res.json();
  return Response.json({ success: true, id: data.data?.id, platform: "x" });
}

async function publishToLinkedIn(text: string, imageUrl?: string) {
  const token = process.env.LINKEDIN_ACCESS_TOKEN;
  const orgId = process.env.LINKEDIN_ORG_ID;
  if (!token) return Response.json({ error: "LinkedIn not connected. Add LINKEDIN_ACCESS_TOKEN to .env.local" }, { status: 401 });

  const author = orgId ? `urn:li:organization:${orgId}` : "urn:li:person:me";

  const body: Record<string, unknown> = {
    author,
    lifecycleState: "PUBLISHED",
    specificContent: {
      "com.linkedin.ugc.ShareContent": {
        shareCommentary: { text },
        shareMediaCategory: imageUrl ? "IMAGE" : "NONE",
        ...(imageUrl && {
          media: [{ status: "READY", originalUrl: imageUrl }],
        }),
      },
    },
    visibility: { "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC" },
  };

  const res = await fetch("https://api.linkedin.com/v2/ugcPosts", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      "X-Restli-Protocol-Version": "2.0.0",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = await res.text();
    return Response.json({ error: `LinkedIn publish failed: ${err}` }, { status: res.status });
  }

  const data = await res.json();
  return Response.json({ success: true, id: data.id, platform: "linkedin" });
}

async function publishToInstagram(caption: string, imageUrl?: string) {
  const token = process.env.META_ACCESS_TOKEN;
  const igAccountId = process.env.INSTAGRAM_BUSINESS_ID;

  if (!token || !igAccountId) {
    return Response.json({ error: "Instagram not connected. Add META_ACCESS_TOKEN and INSTAGRAM_BUSINESS_ID to .env.local" }, { status: 401 });
  }

  if (!imageUrl) {
    return Response.json({ error: "Instagram requires an image URL" }, { status: 400 });
  }

  // Step 1: Create media container
  const containerRes = await fetch(
    `https://graph.facebook.com/v18.0/${igAccountId}/media?image_url=${encodeURIComponent(imageUrl)}&caption=${encodeURIComponent(caption)}&access_token=${token}`,
    { method: "POST" }
  );

  if (!containerRes.ok) {
    return Response.json({ error: "Instagram media container creation failed" }, { status: 500 });
  }

  const { id: containerId } = await containerRes.json();

  // Step 2: Publish the container
  const publishRes = await fetch(
    `https://graph.facebook.com/v18.0/${igAccountId}/media_publish?creation_id=${containerId}&access_token=${token}`,
    { method: "POST" }
  );

  if (!publishRes.ok) {
    return Response.json({ error: "Instagram publish failed" }, { status: 500 });
  }

  const { id } = await publishRes.json();
  return Response.json({ success: true, id, platform: "instagram" });
}
