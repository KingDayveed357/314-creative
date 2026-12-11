import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { audit, budgetRanges, packages, workingTerms } from "@/config/offer";
import { foundingPartners, site } from "@/config/site";
import { unconfirmed as collectiveUnconfirmed } from "@/content/collective";
import { unconfirmedPrivacy } from "@/content/privacy";
import { founders } from "@/content/team";
import { caseStudies, publishProblems } from "@/content/work";
import { showDrafts } from "@/lib/draft";

export const metadata: Metadata = { title: "Launch check", robots: { index: false, follow: false } };

type Item = { label: string; done: boolean; where: string };

/**
 * Development only: everything still missing or unconfirmed before launch, in one list.
 * Production builds return 404 for this page.
 */
export default function LaunchCheckPage() {
  if (!showDrafts) notFound();

  const env = (name: string) => Boolean(process.env[name]);

  const groups: { title: string; items: Item[] }[] = [
    {
      title: "Contact and programme facts",
      items: [
        { label: "WhatsApp number", done: Boolean(site.whatsapp), where: "NEXT_PUBLIC_WHATSAPP" },
        { label: "Contact email", done: Boolean(site.email), where: "NEXT_PUBLIC_CONTACT_EMAIL" },
        { label: "Founding Partners closing date", done: Boolean(foundingPartners.closingDate), where: "NEXT_PUBLIC_FP_CLOSING_DATE" },
        { label: "Founding Partners decision date", done: Boolean(foundingPartners.decisionDate), where: "NEXT_PUBLIC_FP_DECISION_DATE" },
        { label: "Reply within 2 working days (proposal)", done: false, where: "config/site.ts replyWorkingDays" },
      ],
    },
    {
      title: "People",
      items: founders.flatMap((f) => [
        { label: `${f.practice} lead: name`, done: Boolean(f.name), where: "content/team.ts" },
        { label: `${f.practice} lead: two-line bio`, done: Boolean(f.bio), where: "content/team.ts" },
        { label: `${f.practice} lead: daylight portrait (optional)`, done: Boolean(f.portrait.src), where: "content/team.ts" },
      ]),
    },
    {
      title: "Prices and terms",
      items: [
        { label: "Daylight Audit price", done: Boolean(audit.price), where: "config/offer.ts audit.price" },
        { label: "Audit fee credited within 60 days", done: audit.creditTerm.approved, where: "config/offer.ts audit.creditTerm" },
        ...packages.flatMap((p) => [
          { label: `${p.name}: starting price`, done: Boolean(p.price), where: "config/offer.ts packages" },
          { label: `${p.name}: typical weeks`, done: Boolean(p.weeks), where: "config/offer.ts packages" },
        ]),
        ...workingTerms.map((t) => ({ label: `Term: ${t.title}`, done: t.approved, where: "config/offer.ts workingTerms" })),
        { label: "Budget ranges on the enquiry form", done: budgetRanges.length > 0, where: "config/offer.ts budgetRanges" },
      ],
    },
    {
      title: "Creative collective",
      items: collectiveUnconfirmed().map((u) => ({ label: u, done: false, where: "content/collective.ts" })),
    },
    {
      title: "Privacy notice",
      items: [
        ...unconfirmedPrivacy().map((u) => ({ label: u, done: false, where: "content/privacy.ts" })),
        { label: "Legal review against the NDPA 2023 and GAID 2025", done: false, where: "a lawyer" },
      ],
    },
    {
      title: "Services and keys",
      items: [
        { label: "Google Apps Script endpoint", done: env("APPLICATIONS_ENDPOINT"), where: "APPLICATIONS_ENDPOINT" },
        { label: "Turnstile site key", done: env("NEXT_PUBLIC_TURNSTILE_SITE_KEY"), where: "NEXT_PUBLIC_TURNSTILE_SITE_KEY" },
        { label: "Turnstile secret key", done: env("TURNSTILE_SECRET_KEY"), where: "TURNSTILE_SECRET_KEY" },
        { label: "Live site address", done: env("NEXT_PUBLIC_SITE_URL"), where: "NEXT_PUBLIC_SITE_URL" },
      ],
    },
    {
      title: "Work",
      items: caseStudies.map((cs) => ({
        label: `${cs.title} (${cs.status})${cs.status === "draft" ? `: ${publishProblems(cs).join("; ") || "ready to publish"}` : ""}`,
        done: cs.status === "published",
        where: `content/work/${cs.slug}.ts`,
      })),
    },
  ];

  const all = groups.flatMap((g) => g.items);
  const left = all.filter((i) => !i.done).length;

  return (
    <section className="wrap py-14 md:py-20">
      <p className="text-[15px] font-bold text-cobalt">Development only. Not built into the live site.</p>
      <h1 className="type-display mt-2 text-[40px] md:text-[64px]">Launch check</h1>
      <p className="mt-4 text-muted">
        {left} of {all.length} items still open. Missing content is hidden on the live site; unconfirmed
        terms keep their draft bars until they&apos;re resolved.
      </p>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="border-b-2 border-ink pb-2 text-xl font-bold">{g.title}</h2>
            <ul className="mt-2">
              {g.items.map((i) => (
                <li key={i.label} className="grid grid-cols-[28px_minmax(0,1fr)] gap-2 border-b border-ink/15 py-2.5 text-[16px]">
                  <span aria-hidden="true" className={i.done ? "text-cobalt" : "text-sign-red"}>
                    {i.done ? "✓" : "○"}
                  </span>
                  <span>
                    <span className="sr-only">{i.done ? "Done: " : "Open: "}</span>
                    {i.label}
                    <span className="block text-[13px] text-muted">{i.where}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
