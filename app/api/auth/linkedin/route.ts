// LinkedIn OAuth 2.0 flow
// Scopes needed: r_liteprofile, r_emailaddress, w_member_social, r_organization_social, w_organization_social

export async function GET() {
  const clientId = process.env.LINKEDIN_CLIENT_ID;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/linkedin/callback`;

  if (!clientId) {
    return Response.json({ error: "LinkedIn Client ID not configured" }, { status: 500 });
  }

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "openid profile email w_member_social",
    state: crypto.randomUUID(),
  });

  return Response.redirect(`https://www.linkedin.com/oauth/v2/authorization?${params}`);
}
