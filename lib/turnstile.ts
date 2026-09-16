export async function verifyTurnstileToken(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim().replace(/^["']|["']$/g, "");
  if (!secret) {
    return { success: false, error: "Turnstile is not configured." };
  }

  if (!token) {
    return { success: false, error: "Captcha token is missing." };
  }

  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret,
        response: token,
      }),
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
    const codes = data["error-codes"] || [];
    if (codes.includes("timeout-or-duplicate")) {
      return {
        success: false,
        error: "The captcha expired. Please verify it again.",
      };
    }
    if (codes.includes("invalid-input-secret")) {
      return {
        success: false,
        error: "Captcha is misconfigured. Please contact the bakery.",
      };
    }
    return {
      success: false,
      error: "Please complete the captcha and try again.",
    };
  }

  return { success: true as const };
}
