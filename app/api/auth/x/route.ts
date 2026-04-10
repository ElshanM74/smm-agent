// X (Twitter) OAuth 2.0 PKCE flow

function base64urlEncode(buffer: ArrayBuffer | Uint8Array) {
  const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function generatePKCE() {
  const rawVerifier = crypto.getRandomValues(new Uint8Array(32));
  const verifier = base64urlEncode(rawVerifier);
  const challenge = base64urlEncode(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))
  );
  return { verifier, challenge };
}

export async function GET() {
  const clientId = process.env.X_CLIENT_ID;
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/x/callback`;

  if (!clientId) {
    return Response.json({ error: "X Client ID not configured" }, { status: 500 });
  }

  const { verifier, challenge } = await generatePKCE();
  const state = crypto.randomUUID();

  const params = new URLSearchParams({
    response_type: "code",
    client_id: clientId,
    redirect_uri: redirectUri,
    scope: "tweet.read tweet.write users.read offline.access",
    state,
    code_challenge: challenge,
    code_challenge_method: "S256",
  });

  const response = Response.redirect(`https://twitter.com/i/oauth2/authorize?${params}`);
  response.headers.set("Set-Cookie", `x_pkce_verifier=${verifier}; HttpOnly; Path=/; SameSite=Lax; Max-Age=600`);
  return response;
}
