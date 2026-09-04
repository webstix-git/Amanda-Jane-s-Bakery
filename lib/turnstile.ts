export async function verifyTurnstileToken(token: string, ip?: string | null) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    return { success: false, error: "Turnstile is not configured." };
  }

  if (!token) {
    return { success: false, error: "Captcha token is missing." };
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (ip) body.set("remoteip", ip);

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      body,
    },
  );

  if (!res.ok) {
    return { success: false, error: "Captcha verification failed." };
  }

  const data = (await res.json()) as {
    success?: boolean;
    "error-codes"?: string[];
  };

  if (!data.success) {
    return {
      success: false,
      error: "Please complete the captcha and try again.",
    };
  }

  return { success: true as const };
}
