import type { Metadata } from "next";
import { Suspense } from "react";
import { budgetRanges } from "@/config/offer";
import { site, whatsappLink } from "@/config/site";
import { EnquiryForm } from "./EnquiryForm";
import { aboutToSituation } from "./options";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell 314 Creative where your business is. We reply within two working days with a call, then a written recommendation.",
};

function Aside() {
  const wa = whatsappLink();
  return (
    <div className="flex flex-col gap-7">
      <h1 className="type-display text-[44px] md:text-[clamp(48px,5.4vw,80px)]">Tell us where you are.</h1>
      <p className="text-muted">
        A few questions so the first conversation is useful. If we&apos;re not the right fit, we&apos;ll
        say so and suggest who might be.
      </p>
      <div className="bg-cobalt p-7 text-white">
        <h2 data-reveal="mask" className="type-display text-[22px]">What happens next</h2>
        <ol className="mt-4 grid list-decimal gap-2 pl-5.5 text-[16px]">
          <li>We reply within {site.replyWorkingDays} working days.</li>
          <li>A 30-minute call, or a visit if you&apos;re in Port Harcourt.</li>
          <li>A written recommendation: an audit, a package, or an honest &ldquo;not us&rdquo;.</li>
        </ol>
      </div>
      {(wa || site.email) && (
        <div className="grid gap-1.5 text-[16px]">
          <b>Prefer to talk?</b>
          {wa && (
            <a href={wa} className="font-bold underline">
              WhatsApp us
            </a>
          )}
          {site.email && (
            <a href={`mailto:${site.email}`} className="font-bold underline">
              {site.email}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

async function FormWithTopic({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { about } = await searchParams;
  const topic = typeof about === "string" ? aboutToSituation[about] : undefined;
  return <EnquiryForm aside={<Aside />} initialSituation={topic} budgetRanges={budgetRanges} whatsapp={site.whatsapp} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <Suspense fallback={<EnquiryForm aside={<Aside />} budgetRanges={budgetRanges} whatsapp={site.whatsapp} />}>
      <FormWithTopic searchParams={searchParams} />
    </Suspense>
  );
}
