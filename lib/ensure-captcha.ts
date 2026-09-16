import type { TurnstileHandle } from "@/components/forms/Turnstile";

export async function ensureCaptcha(token: string) {
  const trimmed = token.trim();
  if (!trimmed) throw new Error("captcha");

  const res = await fetch("/api/verify-turnstile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: trimmed }),
  });

  const data = (await res.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
  } | null;

  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "captcha");
  }
}

export function captchaErrorMessage(err: unknown, fallback: string) {
  if (!(err instanceof Error)) return fallback;
  if (err.message === "captcha") {
    return "Please complete the captcha and try again.";
  }
  if (
    err.message.toLowerCase().includes("captcha") ||
    err.message.toLowerCase().includes("turnstile")
  ) {
    return err.message;
  }
  return fallback;
}

export function tokenFromForm(
  form: HTMLFormElement,
  widget: TurnstileHandle | null,
) {
  const fromWidget = widget?.getToken().trim() ?? "";
  if (fromWidget) return fromWidget;

  const fields = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
    "[name='cf-turnstile-response']",
  );
  for (const field of fields) {
    const value = field.value.trim();
    if (value) return value;
  }
  return "";
}
