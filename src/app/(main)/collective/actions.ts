"use server";

import { disciplines } from "@/content/collective";
import { contactKind, forwardToStore } from "@/lib/forms";
import { checkHuman, humanCheckError } from "@/lib/human";

export type CollectiveField = "name" | "discipline" | "portfolio" | "contact" | "hours" | "city" | "consent";
type Values = Partial<Record<CollectiveField, string>>;

export type CollectiveState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<CollectiveField | "human", string>>; values: Values }
  | { status: "ok"; reference: string; firstName: string }
  | { status: "duplicate" }
  | { status: "unavailable"; values: Values };

const str = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);

export async function applyToCollective(_prev: CollectiveState, form: FormData): Promise<CollectiveState> {
  const values: Values = {
    name: str(form, "name", 120),
    discipline: str(form, "discipline", 40),
    portfolio: str(form, "portfolio", 300),
    contact: str(form, "contact", 160),
    hours: str(form, "hours", 40),
    city: str(form, "city", 80),
  };

  if (str(form, "website", 200)) return { status: "ok", reference: "CO-0000", firstName: "" };

  const errors: Partial<Record<CollectiveField, string>> = {};
  if (!values.name) errors.name = "Add your name.";
  if (!(disciplines as readonly string[]).includes(values.discipline ?? "")) errors.discipline = "Choose your discipline.";
  if (!values.portfolio) errors.portfolio = "Add a link to your work, such as Behance, Instagram, a website or a drive folder.";
  else {
    const withScheme = /^https?:\/\//i.test(values.portfolio) ? values.portfolio : `https://${values.portfolio}`;
    try {
      const url = new URL(withScheme);
      if (!url.hostname.includes(".")) throw new Error("no host");
      values.portfolio = url.toString();
    } catch {
      errors.portfolio = "That link doesn't look right. Paste the full address, e.g. behance.net/yourname.";
    }
  }
  if (!values.contact) errors.contact = "Add an email address or WhatsApp number.";
  else if (!contactKind(values.contact)) errors.contact = "Enter a full email address or a phone number with at least 10 digits.";
  if (form.get("consent") !== "on") errors.consent = "Please tick this so we can store your application.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const human = await checkHuman(form);
  if (human === "failed") return { status: "invalid", errors: { human: humanCheckError }, values };
  if (human === "unreachable") return { status: "unavailable", values };

  try {
    const out = await forwardToStore("collective", { ...values, consent: true });
    if (!out) return { status: "unavailable", values };
    if (!out.ok && out.error === "duplicate") return { status: "duplicate" };
    if (!out.ok || !out.ref) throw new Error(out.error ?? "store failed");
    return { status: "ok", reference: out.ref, firstName: (values.name ?? "").split(" ")[0] };
  } catch (err) {
    console.error("Collective application failed", err);
    return { status: "unavailable", values };
  }
}
