// Instagram (Meta) OAuth callback

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error || !code) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=instagram_denied`);
  }

  const appId = process.env.META_APP_ID!;
  const appSecret = process.env.META_APP_SECRET!;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/instagram/callback`;

  // Exchange code for short-lived token
  const tokenRes = await fetch("https://graph.facebook.com/v18.0/oauth/access_token", {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  const tokenUrl = new URL("https://graph.facebook.com/v18.0/oauth/access_token");
  tokenUrl.searchParams.set("client_id", appId);
  tokenUrl.searchParams.set("redirect_uri", redirectUri);
  tokenUrl.searchParams.set("client_secret", appSecret);
  tokenUrl.searchParams.set("code", code);

  const shortRes = await fetch(tokenUrl.toString());
  if (!shortRes.ok) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=instagram_token`);
  }
  const { access_token: shortToken } = await shortRes.json();

  // Exchange for long-lived token (60 days)
  const longUrl = new URL("https://graph.facebook.com/v18.0/oauth/access_token");
  longUrl.searchParams.set("grant_type", "fb_exchange_token");
  longUrl.searchParams.set("client_id", appId);
  longUrl.searchParams.set("client_secret", appSecret);
  longUrl.searchParams.set("fb_exchange_token", shortToken);

  const longRes = await fetch(longUrl.toString());
  const { access_token } = await longRes.json();

  return Response.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/settings?instagram_token=${access_token}&connected=instagram`
  );
}
