/**
 * Sends a validated form to the Google Apps Script web app (APPLICATIONS_ENDPOINT), which
 * stores it in the private Sheet and sends the emails. `kind` picks the sheet tab.
 * Returns null when the endpoint isn't configured, so callers can offer WhatsApp instead.
 */
export async function forwardToStore(
  kind: "application" | "enquiry" | "collective",
  payload: Record<string, unknown>,
): Promise<{ ok: boolean; ref?: string; error?: string } | null> {
  const endpoint = process.env.APPLICATIONS_ENDPOINT;
  if (!endpoint) return null;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ ...payload, kind, website: "" }),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  return (await res.json()) as { ok: boolean; ref?: string; error?: string };
}

/** Accepts an email address or a phone number with at least 10 digits. */
export function contactKind(value: string): "email" | "phone" | null {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "email";
  if (/^[+\d][\d\s()-]*$/.test(value) && value.replace(/\D/g, "").length >= 10) return "phone";
  return null;
}

/** "Tuesday 15 December": n working days (Mon–Fri) after today, in Lagos time. */
export function workingDaysFromNow(n: number) {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Lagos" }));
  const d = new Date(now);
  let added = 0;
  while (added < n) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}
