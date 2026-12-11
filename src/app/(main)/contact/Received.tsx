"use client";
/* eslint-disable react/no-unescaped-entities */

import Link from "next/link";
import { useEffect, useRef } from "react";

/** Confirmation after an enquiry is stored. Designed as the "Confirm" board on the canvas. */
export function Received({
  reference,
  firstName,
  business,
  contact,
  viaEmail,
  replyBy,
  whatsapp,
}: {
  reference: string;
  firstName: string;
  business: string;
  contact: string;
  viaEmail: boolean;
  replyBy: string;
  whatsapp: string;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headingRef.current?.focus();
    headingRef.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <section className="grid md:min-h-[640px] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" aria-live="polite">
      <div className="wrap flex flex-col justify-center gap-7 py-14 md:px-12 md:py-20 lg:px-24">
        <h1 ref={headingRef} tabIndex={-1} className="outline-none">
          <span className="sr-only">Received</span>
          <svg viewBox="0 0 700 150" className="w-full max-w-[460px]" aria-hidden="true">
            <g filter="url(#paint)" style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }}>
              <path
                d="M24 80 L62 118 L140 22"
                stroke="var(--color-cobalt)"
                strokeWidth={22}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text x={168} y={114} fontSize={92} fill="var(--color-sign-red)">
                Received
              </text>
              <text x={163} y={109} fontSize={92} fill="var(--color-ink)">
                Received
              </text>
            </g>
          </svg>
        </h1>
        <p className="max-w-[24em] text-[21px] leading-[1.4] md:text-[26px]">
          Thank you{firstName ? `, ${firstName}` : ""}. We've got your enquiry
          {business ? ` about ${business}` : ""}
          {viaEmail ? ` and sent a copy to ${contact}.` : contact ? `. We'll reply on WhatsApp at ${contact}.` : "."}
        </p>
        <p className="-mt-3 text-[15px] text-muted">Reference {reference}</p>
        <ol className="grid gap-6 border-t-2 border-ink pt-5 text-[16px] leading-[1.45] sm:grid-cols-3">
          <li>
            <b aria-hidden="true" className="block text-[28px] text-cobalt [font-stretch:125%]">1</b>
            We read it and reply within two working days, by {replyBy}.
          </li>
          <li>
            <b aria-hidden="true" className="block text-[28px] text-cobalt [font-stretch:125%]">2</b>
            We suggest a time for a 30-minute call.
          </li>
          <li>
            <b aria-hidden="true" className="block text-[28px] text-cobalt [font-stretch:125%]">3</b>
            You get a written recommendation, even if it's "not us".
          </li>
        </ol>
        <div className="flex flex-wrap gap-3.5">
          <Link href="/services" className="bg-ink px-6 py-3.5 font-bold text-white hover:bg-cobalt">
            See how we work
          </Link>
          {whatsapp && (
            <a href={`https://wa.me/${whatsapp}`} className="border-2 border-ink px-5.5 py-3 font-bold">
              Message us on WhatsApp
            </a>
          )}
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-cobalt md:block" aria-hidden="true">
        <svg viewBox="0 0 600 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
          <g filter="url(#paint)" style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }} transform="rotate(-8 300 450)">
            <text x={40} y={520} fontSize={300} fill="var(--color-sun)">314</text>
            <text x={28} y={508} fontSize={300} fill="#fff">314</text>
          </g>
          <path d="M60 640 C 220 610, 380 660, 540 620" stroke="var(--color-sun)" strokeWidth={14} fill="none" strokeLinecap="round" filter="url(#paint)" />
        </svg>
      </div>
    </section>
  );
}
