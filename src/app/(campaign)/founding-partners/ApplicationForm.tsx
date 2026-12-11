"use client";
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { HumanCheck } from "@/components/forms/HumanCheck";
import { useActionState, useEffect, useRef, useState } from "react";
import { apply, type ApplyState, type Field } from "./actions";

const sectors = [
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

const order: Field[] = ["business", "sector", "name", "whatsapp", "email", "challenge", "consent"];

function summary(v: Partial<Record<Field, string>>) {
  return [
    "Founding partner application, 314 Creative",
    `Business: ${v.business ?? ""}`,
    `Type: ${v.sector ?? ""}`,
    `Name: ${v.name ?? ""}`,
    `WhatsApp: ${v.whatsapp ?? ""}`,
    v.online ? `Online: ${v.online}` : "",
    v.email ? `Email: ${v.email}` : "",
    `Biggest challenge: ${v.challenge ?? ""}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function ApplicationForm({ whatsapp, decisionDate }: { whatsapp: string; decisionDate: string }) {
  const [state, action, pending] = useActionState<ApplyState, FormData>(apply, { status: "idle" });
  const [copied, setCopied] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "unavailable" ? state.values : {};
  const done = state.status === "ok";
  const when = decisionDate ? `by ${decisionDate}` : "once selection is complete";

  useEffect(() => {
    if (state.status === "invalid") {
      const first = order.find((f) => errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status !== "idle") {
      resultRef.current?.focus();
    }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  const err = (f: Field) =>
    errors[f] ? { "aria-invalid": true as const, "aria-describedby": `e-${f}` } : {};

  const fallbackText = state.status === "unavailable" ? summary(state.values) : "";
  const waHref = whatsapp && fallbackText ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(fallbackText)}` : "";

  return (
    <section className="band apply" id="apply" aria-labelledby="apply-h">
      <div className="wrap">
        <div className="intro">
          <h2 id="apply-h">Apply to be a founding partner</h2>
          <p>Tell us about your business. We read every application and reply to each one.</p>
        </div>
        <form ref={formRef} className="form" action={action} noValidate>
          <fieldset disabled={done || pending} style={{ display: "contents" }}>
            <div className="f">
              <label htmlFor="business">Business name</label>
              <input id="business" name="business" autoComplete="organization" required defaultValue={values.business} key={`b${values.business}`} {...err("business")} />
              <span className="err" id="e-business">{errors.business}</span>
            </div>
            <div className="f">
              <label htmlFor="sector">What kind of business</label>
              <select id="sector" name="sector" required defaultValue={values.sector ?? ""} key={`s${values.sector}`} {...err("sector")}>
                <option value="">Choose one</option>
                {sectors.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <span className="err" id="e-sector">{errors.sector}</span>
            </div>
            <div className="f">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" autoComplete="name" required defaultValue={values.name} key={`n${values.name}`} {...err("name")} />
              <span className="err" id="e-name">{errors.name}</span>
            </div>
            <div className="f">
              <label htmlFor="whatsapp">WhatsApp number</label>
              <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" placeholder="0803 000 0000" required defaultValue={values.whatsapp} key={`w${values.whatsapp}`} {...err("whatsapp")} />
              <span className="err" id="e-whatsapp">{errors.whatsapp}</span>
            </div>
            <div className="f">
              <label htmlFor="online">
                Instagram or website <small>(optional)</small>
              </label>
              <input id="online" name="online" placeholder="@yourbusiness" defaultValue={values.online} key={`o${values.online}`} />
            </div>
            <div className="f">
              <label htmlFor="email">
                Email <small>(optional, for a confirmation copy)</small>
              </label>
              <input id="email" name="email" type="email" autoComplete="email" inputMode="email" defaultValue={values.email} key={`e${values.email}`} {...err("email")} />
              <span className="err" id="e-email">{errors.email}</span>
            </div>
            <div className="f full">
              <label htmlFor="challenge">What's the biggest thing holding your business back right now?</label>
              <textarea
                id="challenge"
                name="challenge"
                required
                placeholder="For example: customers can't find our menu, our logo looks dated, we post only when we remember."
                defaultValue={values.challenge}
                key={`c${values.challenge}`}
                {...err("challenge")}
              />
              <span className="err" id="e-challenge">{errors.challenge}</span>
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="website">Leave this empty</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <div className="f full consent">
              <label htmlFor="consent">
                <input id="consent" name="consent" type="checkbox" required defaultChecked={state.status === "invalid" && !errors.consent} key={`k${state.status}`} {...err("consent")} /> I agree to 314 Creative
                storing these details to assess my application, as explained below.
              </label>
              <span className="err" id="e-consent">{errors.consent}</span>
            </div>
            <HumanCheck className="f full" resetKey={state} error={errors.human} errorClassName="err" />
            <details className="full privacy">
              <summary>How we handle your application</summary>
              <p>
                We collect only what's in this form. It's stored in a private spreadsheet that only the three
                founders can open, used only to assess your application and contact you about this programme, and
                never sold or shared with anyone else. We keep it for 12 months, then delete it. To see, correct
                or delete your details at any time, message us on WhatsApp. The full details are in our{" "}
                <Link href="/privacy" style={{ textDecoration: "underline" }}>
                  privacy notice
                </Link>
                .
              </p>
            </details>
            {!done && (
              <div className="sendrow">
                <button className="btn hib" type="submit">
                  {pending ? "Sending…" : state.status === "unavailable" ? "Try again" : "Send application"}
                </button>
                <span className="note" style={{ color: "#7a5a68", margin: 0 }}>
                  Takes about five minutes.
                </span>
              </div>
            )}
          </fieldset>

          <div ref={resultRef} tabIndex={-1} className={`result${state.status !== "idle" && state.status !== "invalid" ? " on" : ""}`} aria-live="polite">
            {state.status === "ok" && (
              <>
                <b>
                  Thank you{state.firstName ? `, ${state.firstName}` : ""}. We've received your application.
                </b>
                <p style={{ marginTop: 8 }}>
                  Reference {state.ref}. We'll be in touch on WhatsApp to arrange a short visit, and we'll tell
                  every applicant our decision {when}.{state.emailed ? " A copy is on its way to your email." : ""}
                </p>
              </>
            )}
            {state.status === "duplicate" && (
              <>
                <b>We already have this application.</b>
                <p style={{ marginTop: 8 }}>
                  An application from this WhatsApp number arrived in the last few minutes, so we haven't saved it
                  twice. We'll be in touch {when}.
                </p>
              </>
            )}
            {state.status === "unavailable" && (
              <>
                <b>We couldn't send that just now.</b>
                <p style={{ marginTop: 8 }}>
                  Try again in a moment, or send the same details to us on WhatsApp.
                </p>
                <pre>{fallbackText}</pre>
                <div className="ctas" style={{ marginTop: 0 }}>
                  {waHref && (
                    <a className="btn hib" href={waHref}>
                      Send on WhatsApp
                    </a>
                  )}
                  <button
                    className="btn line"
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(fallbackText);
                        setCopied("Copied. Paste it into a message to us.");
                      } catch {
                        setCopied("Copying isn't allowed here. Select the text above and copy it manually.");
                      }
                    }}
                  >
                    Copy text
                  </button>
                </div>
                <p className="note" style={{ color: "#7a5a68" }}>
                  {copied}
                </p>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
