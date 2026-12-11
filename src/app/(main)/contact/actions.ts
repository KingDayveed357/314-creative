"use server";

import { budgetRanges } from "@/config/offer";
import { site } from "@/config/site";
import { contactKind, forwardToStore, workingDaysFromNow } from "@/lib/forms";
import { checkHuman, humanCheckError } from "@/lib/human";
import { needs, situations, timings } from "./options";

export type EnquiryField = "name" | "business" | "contact" | "situation" | "needs" | "timing" | "budget" | "about" | "consent";
type Values = Partial<Record<EnquiryField, string>> & { needsList?: string[] };

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: Partial<Record<EnquiryField | "human", string>>; values: Values }
  | { status: "ok"; reference: string; firstName: string; business: string; contact: string; viaEmail: boolean; replyBy: string }
  | { status: "duplicate"; replyBy: string }
  | { status: "unavailable"; values: Values };

const str = (form: FormData, key: string, max: number) => String(form.get(key) ?? "").trim().slice(0, max);

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values: Values = {
    name: str(form, "name", 120),
    business: str(form, "business", 120),
    contact: str(form, "contact", 160),
    situation: str(form, "situation", 60),
    timing: str(form, "timing", 40),
    budget: str(form, "budget", 60),
    about: str(form, "about", 3000),
    needsList: form.getAll("needs").map(String).filter((n) => (needs as readonly string[]).includes(n)),
  };
  const replyBy = workingDaysFromNow(site.replyWorkingDays);

  // Spam trap: pretend it worked.
  if (str(form, "website", 200)) {
    return { status: "ok", reference: "EN-0000", firstName: "", business: "", contact: "", viaEmail: false, replyBy };
  }

  const errors: Partial<Record<EnquiryField, string>> = {};
  if (!values.name) errors.name = "Add your name.";
  if (!values.business) errors.business = "Add the business name, or your own name if it's personal.";
  const kind = contactKind(values.contact ?? "");
  if (!values.contact) errors.contact = "Add an email address or WhatsApp number.";
  else if (!kind) errors.contact = "Enter a full email address or a phone number with at least 10 digits.";
  if (!(situations as readonly string[]).includes(values.situation ?? "")) errors.situation = "Choose the option closest to where you are.";
  if (values.timing && !(timings as readonly string[]).includes(values.timing)) values.timing = "";
  if (values.budget && ![...budgetRanges, "Not sure yet"].includes(values.budget)) values.budget = "";
  if (!values.about) errors.about = "Tell us a little about the business.";
  if (form.get("consent") !== "on") errors.consent = "Please tick this so we can store your enquiry and reply.";
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const human = await checkHuman(form);
  if (human === "failed") return { status: "invalid", errors: { human: humanCheckError }, values };
  if (human === "unreachable") return { status: "unavailable", values };

  try {
    const out = await forwardToStore("enquiry", {
      name: values.name,
      business: values.business,
      contact: values.contact,
      situation: values.situation,
      needs: values.needsList?.join(", ") ?? "",
      timing: values.timing,
      budget: values.budget,
      about: values.about,
      consent: true,
    });
    if (!out) return { status: "unavailable", values };
    if (!out.ok && out.error === "duplicate") return { status: "duplicate", replyBy };
    if (!out.ok || !out.ref) throw new Error(out.error ?? "store failed");
    return {
      status: "ok",
      reference: out.ref,
      firstName: (values.name ?? "").split(" ")[0],
      business: values.business ?? "",
      contact: values.contact ?? "",
      viaEmail: kind === "email",
      replyBy,
    };
  } catch (err) {
    console.error("Enquiry failed", err);
    return { status: "unavailable", values };
  }
}
