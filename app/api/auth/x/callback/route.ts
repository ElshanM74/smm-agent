// X (Twitter) OAuth 2.0 PKCE callback

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error || !code) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=x_denied`);
  }

  // Get PKCE verifier from cookie
  const cookieHeader = request.headers.get("cookie") || "";
  const verifier = cookieHeader.split(";").find((c) => c.trim().startsWith("x_pkce_verifier="))?.split("=")[1];

  if (!verifier) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=x_verifier`);
  }

  const clientId = process.env.X_CLIENT_ID!;
  const clientSecret = process.env.X_CLIENT_SECRET!;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/x/callback`;

  const credentials = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const tokenRes = await fetch("https://api.twitter.com/2/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${credentials}`,
    },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      code_verifier: verifier,
    }),
  });

  if (!tokenRes.ok) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=x_token`);
  }

  const { access_token, refresh_token } = await tokenRes.json();

  const response = Response.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/settings?x_token=${access_token}&connected=x`
  );
  // Clear the PKCE verifier cookie
  response.headers.set("Set-Cookie", "x_pkce_verifier=; Max-Age=0; Path=/");
  return response;
}
