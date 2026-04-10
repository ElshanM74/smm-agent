// Instagram OAuth via Meta (Facebook) — requires Meta Business account
// Uses Facebook Login for Business → Instagram Graph API

export async function GET() {
  const appId = process.env.META_APP_ID;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/instagram/callback`;

  if (!appId) {
    return Response.json({ error: "Meta App ID not configured" }, { status: 500 });
  }

  const params = new URLSearchParams({
    client_id: appId,
    redirect_uri: redirectUri,
    scope: "instagram_basic,instagram_content_publish,instagram_manage_insights,pages_show_list,pages_read_engagement",
    response_type: "code",
    state: crypto.randomUUID(),
  });

  return Response.redirect(`https://www.facebook.com/v18.0/dialog/oauth?${params}`);
}
