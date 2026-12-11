"use client";
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { HumanCheck } from "@/components/forms/HumanCheck";
import { useActionState, useEffect, useRef } from "react";
import { disciplines } from "@/content/collective";
import { applyToCollective, type CollectiveField, type CollectiveState } from "./actions";

const order: CollectiveField[] = ["name", "discipline", "portfolio", "contact", "consent"];
const field = "w-full border-[1.5px] border-ink bg-daylight px-3.5 py-3 text-base aria-invalid:border-2 aria-invalid:border-sign-red";
const labelCls = "grid gap-1.5 text-[15px] font-bold";

function Err({ id, text }: { id: string; text?: string }) {
  return text ? (
    <span id={id} className="text-[15px] font-bold text-sign-red">
      {text}
    </span>
  ) : null;
}

export function CollectiveForm({ whatsapp, replyTime }: { whatsapp: string; replyTime: string }) {
  const [state, action, pending] = useActionState<CollectiveState, FormData>(applyToCollective, { status: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const noticeRef = useRef<HTMLDivElement>(null);

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" || state.status === "unavailable" ? state.values : {};
  const formKey = state.status === "invalid" || state.status === "unavailable" ? JSON.stringify(values) : "fresh";

  useEffect(() => {
    if (state.status === "invalid") {
      const first = order.find((f) => errors[f]);
      if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status !== "idle") {
      noticeRef.current?.focus();
    }
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  if (state.status === "ok") {
    return (
      <div ref={noticeRef} tabIndex={-1} aria-live="polite" className="border-2 border-ink p-7 outline-none md:col-span-7">
        <p className="type-display text-[28px]">Application received.</p>
        <p className="mt-3">
          Thank you{state.firstName ? `, ${state.firstName}` : ""}. Your reference is {state.reference}. We'll look at
          your portfolio and reply to you{replyTime ? ` within ${replyTime}` : ""}, whatever the answer.
        </p>
        <Link href="/studio" className="mt-5 inline-block font-bold underline">
          Back to the studio →
        </Link>
      </div>
    );
  }

  const err = (f: CollectiveField) => (errors[f] ? { "aria-invalid": true as const, "aria-describedby": `e-${f}` } : {});
  const fallbackText =
    state.status === "unavailable"
      ? [
          "Creative collective application, 314 Creative",
          `Name: ${values.name}`,
          `Discipline: ${values.discipline}`,
          `Portfolio: ${values.portfolio}`,
          `Contact: ${values.contact}`,
          values.hours ? `Hours a month: ${values.hours}` : "",
          values.city ? `City: ${values.city}` : "",
        ]
          .filter(Boolean)
          .join("\n")
      : "";

  return (
    <form ref={formRef} key={formKey} action={action} noValidate className="grid content-start gap-4 sm:grid-cols-2 md:col-span-7">
      <label className={labelCls}>
        Name
        <input name="name" autoComplete="name" required className={field} defaultValue={values.name} {...err("name")} />
        <Err id="e-name" text={errors.name} />
      </label>
      <label className={labelCls}>
        Discipline
        <select name="discipline" required className={field} defaultValue={values.discipline ?? ""} {...err("discipline")}>
          <option value="">Choose one</option>
          {disciplines.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
        <Err id="e-discipline" text={errors.discipline} />
      </label>
      <label className={`${labelCls} sm:col-span-2`}>
        Portfolio link (required)
        <input name="portfolio" type="url" inputMode="url" required placeholder="behance.net/yourname" className={field} defaultValue={values.portfolio} {...err("portfolio")} />
        <Err id="e-portfolio" text={errors.portfolio} />
      </label>
      <label className={`${labelCls} sm:col-span-2`}>
        Email or WhatsApp number
        <input name="contact" autoComplete="email" required className={field} defaultValue={values.contact} {...err("contact")} />
        <Err id="e-contact" text={errors.contact} />
      </label>
      <label className={labelCls}>
        Hours a month you could give <span className="font-normal text-muted">(optional)</span>
        <input name="hours" inputMode="numeric" className={field} defaultValue={values.hours} />
      </label>
      <label className={labelCls}>
        City <span className="font-normal text-muted">(optional)</span>
        <input name="city" autoComplete="address-level2" className={field} defaultValue={values.city} />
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
            I agree to 314 Creative storing this application as described in the{" "}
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
      <button
        type="submit"
        disabled={pending}
        className="justify-self-start bg-ink px-7 py-4 text-[17px] font-bold text-white hover:bg-cobalt disabled:opacity-60"
      >
        {pending ? "Sending…" : state.status === "unavailable" ? "Try again" : "Send application"}
      </button>

      {(state.status === "unavailable" || state.status === "duplicate") && (
        <div ref={noticeRef} tabIndex={-1} aria-live="polite" className="border-2 border-ink bg-concrete p-5 sm:col-span-2">
          {state.status === "duplicate" ? (
            <b>We already have your application from a few minutes ago, so we haven't saved it twice.</b>
          ) : (
            <>
              <b>We couldn't send that just now.</b>
              <p className="mt-2 text-[16px]">Try again in a moment, or send the same details to us directly.</p>
              <pre className="mt-3 overflow-x-auto bg-daylight p-3 text-sm whitespace-pre-wrap">{fallbackText}</pre>
              {whatsapp && (
                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(fallbackText)}`}
                  className="mt-3 inline-block bg-ink px-5 py-3 font-bold text-white"
                >
                  Send on WhatsApp
                </a>
              )}
            </>
          )}
        </div>
      )}
    </form>
  );
}
