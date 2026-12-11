"use client";
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import type React from "react";
import { HumanCheck } from "@/components/forms/HumanCheck";
import { useActionState, useEffect, useRef, useState } from "react";
import { sendEnquiry, type EnquiryField, type EnquiryState } from "./actions";
import { needs, situations, timings } from "./options";
import { Received } from "./Received";

const order: EnquiryField[] = ["name", "business", "contact", "situation", "about", "consent"];

const field = "w-full border-[1.5px] border-ink bg-daylight px-3.5 py-3 text-base aria-invalid:border-sign-red aria-invalid:border-2";
const labelCls = "grid gap-1.5 text-[15px] font-bold";
const chip =
  "flex cursor-pointer items-center gap-2 border-[1.5px] border-ink px-3.5 py-2.5 text-base font-medium has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-cobalt";

function Err({ id, text }: { id: string; text?: string }) {
  return text ? (
    <span id={id} className="text-[15px] font-bold text-sign-red">
      {text}
    </span>
  ) : null;
}

export function EnquiryForm({
  initialSituation,
  budgetRanges,
  whatsapp,
  aside,
}: {
  aside: React.ReactNode;
  initialSituation?: string;
  budgetRanges: string[];
  whatsapp: string;
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(sendEnquiry, { status: "idle" });
  const [copied, setCopied] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "unavailable" ? state.values : {};
  // Remount inputs with the returned values after a failed send (React resets forms after actions).
  const formKey = state.status === "invalid" || state.status === "unavailable" ? JSON.stringify(values) : "fresh";

  useEffect(() => {
    if (state.status === "invalid") {
      const first = order.find((f) => errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status === "unavailable" || state.status === "duplicate") {
      noticeRef.current?.focus();
    }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  if (state.status === "ok") return <Received {...state} whatsapp={whatsapp} />;

  const err = (f: EnquiryField) => (errors[f] ? { "aria-invalid": true as const, "aria-describedby": `e-${f}` } : {});
  const fallbackText =
    state.status === "unavailable"
      ? [
          "Project enquiry, 314 Creative",
          `Name: ${values.name}`,
          `Business: ${values.business}`,
          `Contact: ${values.contact}`,
          `Where we are: ${values.situation}`,
          values.needsList?.length ? `Need: ${values.needsList.join(", ")}` : "",
          values.timing ? `Launch: ${values.timing}` : "",
          values.budget ? `Budget: ${values.budget}` : "",
          `About: ${values.about}`,
        ]
          .filter(Boolean)
          .join("\n")
      : "";
  const situation = values.situation ?? initialSituation ?? "";

  return (
    <section className="wrap grid gap-12 pt-10 pb-16 md:grid-cols-12 md:gap-8 md:pt-18 md:pb-24">
      <div className="md:col-span-5">{aside}</div>
    <form
      ref={formRef}
      key={formKey}
      action={action}
      noValidate
      className="grid content-start gap-5 sm:grid-cols-2 md:col-span-7"
      aria-describedby="form-note"
    >
      <label className={labelCls}>
        Your name
        <input name="name" autoComplete="name" required className={field} defaultValue={values.name} {...err("name")} />
        <Err id="e-name" text={errors.name} />
      </label>
      <label className={labelCls}>
        Business name
        <input name="business" autoComplete="organization" required className={field} defaultValue={values.business} {...err("business")} />
        <Err id="e-business" text={errors.business} />
      </label>
      <label className={`${labelCls} sm:col-span-2`}>
        Email or WhatsApp number
        <input name="contact" autoComplete="email" required className={field} defaultValue={values.contact} {...err("contact")} />
        <Err id="e-contact" text={errors.contact} />
      </label>

      <fieldset className="sm:col-span-2" {...(errors.situation ? { "aria-describedby": "e-situation" } : {})}>
        <legend className="mb-2 text-[15px] font-bold">Where are you?</legend>
        <div className="flex flex-wrap gap-2.5">
          {situations.map((s) => (
            <label key={s} className={chip}>
              <input type="radio" name="situation" value={s} defaultChecked={s === situation} className="accent-current" />
              {s}
            </label>
          ))}
        </div>
        <Err id="e-situation" text={errors.situation} />
      </fieldset>

      <fieldset className="sm:col-span-2">
        <legend className="mb-2 text-[15px] font-bold">What do you need? (choose any)</legend>
        <div className="flex flex-wrap gap-2.5">
          {needs.map((n) => (
            <label key={n} className={chip}>
              <input type="checkbox" name="needs" value={n} defaultChecked={values.needsList?.includes(n)} className="accent-current" />
              {n}
            </label>
          ))}
        </div>
      </fieldset>

      <label className={`${labelCls} ${budgetRanges.length ? "" : "sm:col-span-2"}`}>
        When do you want to launch?
        <select name="timing" className={field} defaultValue={values.timing ?? ""}>
          <option value="">Choose one</option>
          {timings.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      {budgetRanges.length > 0 && (
        <label className={labelCls}>
          Budget range
          <select name="budget" className={field} defaultValue={values.budget ?? ""}>
            <option value="">Choose one</option>
            {budgetRanges.map((b) => (
              <option key={b}>{b}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </label>
      )}

      <label className={`${labelCls} sm:col-span-2`}>
        A few lines about the business
        <textarea name="about" rows={4} required className={field} defaultValue={values.about} {...err("about")} />
        <Err id="e-about" text={errors.about} />
      </label>

      <div className="hidden" aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-1.5 sm:col-span-2">
        <label className="flex items-start gap-2.5 text-[15px]">
          <input
            type="checkbox"
            name="consent"
            required
            className="mt-0.5 size-5.5 shrink-0 accent-ink"
            defaultChecked={state.status === "invalid" && !errors.consent}
            {...err("consent")}
          />
          <span>
            I agree to 314 Creative storing these details to reply to me, as described in the{" "}
            <Link href="/privacy" className="underline">
              privacy notice
            </Link>
            .
          </span>
        </label>
        <Err id="e-consent" text={errors.consent} />
      </div>

      <HumanCheck
        className="sm:col-span-2"
        resetKey={state}
        error={errors.human}
        errorClassName="text-[15px] font-bold text-sign-red"
      />
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="bg-ink px-7 py-4 text-[17px] font-bold text-white hover:bg-cobalt disabled:opacity-60"
        >
          {pending ? "Sending…" : state.status === "unavailable" ? "Try again" : "Send enquiry"}
        </button>
        <span id="form-note" className="text-sm text-muted">
          About two minutes to complete.
        </span>
      </div>

      {(state.status === "unavailable" || state.status === "duplicate") && (
        <div ref={noticeRef} tabIndex={-1} aria-live="polite" className="border-2 border-ink bg-concrete p-5 sm:col-span-2">
          {state.status === "duplicate" ? (
            <>
              <b>We already have this enquiry.</b>
              <p className="mt-2 text-[16px]">
                One from the same contact details arrived a few minutes ago, so we haven't saved it twice. We'll
                reply by {state.replyBy}.
              </p>
            </>
          ) : (
            <>
              <b>We couldn't send that just now.</b>
              <p className="mt-2 text-[16px]">Try again in a moment, or send the same details to us directly.</p>
              <pre className="mt-3 overflow-x-auto bg-daylight p-3 text-sm whitespace-pre-wrap">{fallbackText}</pre>
              <div className="mt-3 flex flex-wrap gap-3">
                {whatsapp && (
                  <a
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(fallbackText)}`}
                    className="bg-ink px-5 py-3 font-bold text-white"
                  >
                    Send on WhatsApp
                  </a>
                )}
                <button
                  type="button"
                  className="border-2 border-ink px-5 py-2.5 font-bold"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(fallbackText);
                      setCopied("Copied. Paste it into a message to us.");
                    } catch {
                      setCopied("Copying isn't allowed here. Select the text above and copy it.");
                    }
                  }}
                >
                  Copy text
                </button>
              </div>
              <p className="mt-2 text-sm" aria-live="polite">
                {copied}
              </p>
            </>
          )}
        </div>
      )}
    </form>
    </section>
  );
}
