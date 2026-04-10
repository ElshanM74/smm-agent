// LinkedIn OAuth callback — exchanges code for access token

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const error = url.searchParams.get("error");

  if (error || !code) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=linkedin_denied`);
  }

  const clientId = process.env.LINKEDIN_CLIENT_ID!;
  const clientSecret = process.env.LINKEDIN_CLIENT_SECRET!;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/linkedin/callback`;

  const tokenRes = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });

  if (!tokenRes.ok) {
    return Response.redirect(`${process.env.NEXT_PUBLIC_APP_URL}/settings?error=linkedin_token`);
  }

  const { access_token, expires_in } = await tokenRes.json();

  // In production, store this token in a database.
  // For now, pass it back via URL param so the settings page can store it in localStorage.
  return Response.redirect(
    `${process.env.NEXT_PUBLIC_APP_URL}/settings?linkedin_token=${access_token}&linkedin_expires=${expires_in}&connected=linkedin`
  );
}
