"use server";

/**
 * Founding partner application. Validates on the server, then forwards to the Google Apps
 * Script web app (APPLICATIONS_ENDPOINT), which stores it in the private Sheet and sends the
 * emails. Moving this to a database later only changes `store()`.
 */

export type ApplyState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<Field, string>>; values: Partial<Record<Field, string>> }
  | { status: "ok"; ref: string; firstName: string; emailed: boolean }
  | { status: "duplicate" }
  | { status: "unavailable"; values: Partial<Record<Field, string>> };

export type Field = "business" | "sector" | "name" | "whatsapp" | "online" | "email" | "challenge" | "consent";

const SECTORS = [
  "Restaurant or food",
  "Salon, spa or beauty",
  "Clinic or health",
  "Fashion",
  "Real estate",
  "Logistics",
  "School or training",
  "Events",
  "Other",
];

const limits: Record<Exclude<Field, "consent">, number> = {
  business: 120,
  sector: 60,
  name: 120,
  whatsapp: 30,
  online: 200,
  email: 160,
  challenge: 2000,
};

function read(form: FormData, key: Exclude<Field, "consent">) {
  return String(form.get(key) ?? "").trim().slice(0, limits[key]);
}

export async function apply(_prev: ApplyState, form: FormData): Promise<ApplyState> {
  const values = {
    business: read(form, "business"),
    sector: read(form, "sector"),
    name: read(form, "name"),
    whatsapp: read(form, "whatsapp"),
    online: read(form, "online"),
    email: read(form, "email"),
    challenge: read(form, "challenge"),
  };

  // Spam trap: real people never see or fill this field. Pretend it worked.
  if (String(form.get("website") ?? "")) return { status: "ok", ref: "FP-0000", firstName: "", emailed: false };

  const errors: Partial<Record<Field, string>> = {};
  if (!values.business) errors.business = "Add your business name.";
  if (!SECTORS.includes(values.sector)) errors.sector = "Choose the kind of business.";
  if (!values.name) errors.name = "Add your name.";
  if (!values.whatsapp) errors.whatsapp = "Add a WhatsApp number we can reach you on.";
  else if (values.whatsapp.replace(/\D/g, "").length < 10) errors.whatsapp = "That number looks too short.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "That email address doesn't look right.";
  if (!values.challenge) errors.challenge = "Tell us briefly what's holding the business back.";
  if (form.get("consent") !== "on") errors.consent = "Please tick this so we can store your application.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const endpoint = process.env.APPLICATIONS_ENDPOINT;
  if (!endpoint) return { status: "unavailable", values };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...values, consent: true, website: "" }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const out = (await res.json()) as { ok: boolean; ref?: string; error?: string };
    if (!out.ok && out.error === "duplicate") return { status: "duplicate" };
    if (!out.ok || !out.ref) throw new Error(out.error ?? "store failed");
    return { status: "ok", ref: out.ref, firstName: values.name.split(" ")[0], emailed: Boolean(values.email) };
  } catch (err) {
    console.error("Founding partner application failed", err);
    return { status: "unavailable", values };
  }
}
