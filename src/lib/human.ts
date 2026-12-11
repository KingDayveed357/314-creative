/**
 * Server-side check of the Cloudflare Turnstile token sent with each form.
 *
 * - No TURNSTILE_SECRET_KEY set (local development): the check is skipped. Set both keys
 *   before launch; the honeypot field is the only spam protection without them.
 * - Token missing, invalid, expired or already used: "failed". The form asks the person to
 *   wait for the check and send again.
 * - Cloudflare unreachable: "unreachable". The form offers WhatsApp, so a real person is
 *   never stuck.
 *
 * Docs: https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export const humanCheckError =
  "We couldn't confirm this came from a person. Wait a moment for the security check to finish, then send again.";

export async function checkHuman(form: FormData): Promise<"ok" | "failed" | "unreachable"> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return "ok";

  const token = String(form.get("cf-turnstile-response") ?? "");
  if (!token || token.length > 2048) return "failed";

  try {
    const res = await fetch(SITEVERIFY, {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (data.success) return "ok";
    if (data["error-codes"]?.some((c) => c === "internal-error" || c.includes("secret"))) {
      console.error("Turnstile check misconfigured or down", data["error-codes"]);
      return "unreachable";
    }
    return "failed";
  } catch (err) {
    console.error("Turnstile check unreachable", err);
    return "unreachable";
  }
}
