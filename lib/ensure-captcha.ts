export async function ensureCaptcha(token: string) {
  if (!token) throw new Error("captcha");

  const res = await fetch("/api/verify-turnstile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token }),
  });

  if (!res.ok) throw new Error("captcha");
}
