import type { Metadata } from "next";
import Link from "next/link";
import { PaintedTag, PaintedText } from "@/components/paint/Paint";
import { whatsappLink } from "@/config/site";
import { audit, packageTerms, packages, workingTerms } from "@/config/offer";
import { orPlaceholder } from "@/lib/draft";

export const metadata: Metadata = {
  title: "Services and the Daylight Audit",
  description:
    "Brand, digital and content as one system. Start with a fixed-price Daylight Audit, or choose the package that fits your situation: Opening, Outgrown or Relaunch.",
};

const practices = [
  {
    name: "Brand",
    text: "Strategy, naming support, identity, guidelines, packaging, signage and the templates your team uses every day.",
    items: ["Brand strategy and positioning", "Identity and logo systems", "Signage and print", "Brand guidelines and templates"],
  },
  {
    name: "Digital",
    text: "Websites that do business, not brochures: booking, ordering, payments and WhatsApp hand-off, built fast for real phones on real networks.",
    items: [
      "Website design and build",
      "Booking, ordering and payments",
      "Google Business and search basics",
      "Web and mobile apps (custom projects)",
    ],
  },
  {
    name: "Content",
    text: "A content plan that matches the brand, plus the photography and short video to carry it, made so your team can keep going after we leave.",
    items: ["Content strategy", "Photography and short-form video", "Social templates and posting guides", "Launch campaigns"],
  },
];

const checks = [
  { title: "The street.", text: "Signboard, shopfront, packaging and printed material, photographed in daylight." },
  { title: "The chat.", text: "How enquiries are answered on WhatsApp and Instagram, with your permission." },
  { title: "The feed.", text: "Profile, posts and how consistent they look." },
  { title: "The search.", text: "Google listing, reviews, maps and what a stranger finds." },
  { title: "The site.", text: "Speed and usability on a mid-range phone, and whether a visitor can book or buy." },
];

const faqs = [
  {
    q: "Do you work with businesses outside Port Harcourt?",
    a: "Yes. Audits outside the city are done remotely, with a local photographer where needed. We work in West Africa Time, which overlaps with the UK and Europe.",
  },
  {
    q: "Can I hire you for just a logo or just a website?",
    a: "For a custom project, yes. We'll tell you honestly if the rest of your presence will undercut it.",
  },
  {
    q: "Do you manage social media or run ads?",
    a: "Not yet. We build the content system and hand it over with templates and a guide. Ongoing management comes later.",
  },
  {
    q: "How do you price?",
    a: "Fixed prices for the audit and packages. Custom projects are quoted after an audit or a scoping call.",
  },
];

export default function ServicesPage() {
  const message = whatsappLink("Hello 314 Creative, I'd like to talk about a project.");

  return (
    <>
      {/* Intro */}
      <section className="wrap grid items-end gap-6 pt-10 pb-12 md:grid-cols-12 md:gap-8 md:pt-18 md:pb-16">
        <h1 className="type-display text-[44px] md:col-span-8 md:text-[clamp(48px,6vw,88px)]">
          Three practices. One system.
        </h1>
        <p className="text-muted md:col-span-4">
          Every project draws on brand, digital and content together. You don&apos;t hire three
          suppliers and hope they agree.
        </p>
      </section>

      {/* Practices */}
      <section className="wrap pb-16 md:pb-24" aria-label="Practices">
        {practices.map((p, i) => (
          <div
            key={p.name}
            className={`grid gap-4 border-t-2 border-ink pt-6 md:grid-cols-12 md:gap-8 md:pt-7 ${i ? "mt-10" : ""} ${i === practices.length - 1 ? "border-b-2 pb-7" : ""}`}
          >
            <h2 data-reveal="mask" className="type-display text-[30px] md:col-span-3 md:text-4xl">{p.name}</h2>
            <p className="md:col-span-5">{p.text}</p>
            <ul className="text-[16px] leading-[1.7] text-muted md:col-span-4">
              {p.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-[15px] text-muted">
          Coming later, inside the same practices: social media management, motion design, film
          production and paid media.
        </p>
      </section>

      {/* Daylight Audit: the one painted element on this screen */}
      <section id="audit" className="scroll-mt-6 bg-cobalt py-16 text-white md:py-24" aria-labelledby="audit-h">
        <div className="wrap grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <p className="mb-3.5 text-[15px]">Start here</p>
            <h2 id="audit-h">
              <PaintedText text="Daylight Audit" tone="onCobalt" size={96} className="w-full max-w-[560px]" />
            </h2>
            <p className="mt-6 text-[19px] leading-[1.5] md:text-[21px]">
              A paid, fixed-price diagnostic. We walk the path your customers walk and show you, in
              plain language, where your business is losing trust or sales.
            </p>
            <p className="mt-6 text-2xl font-extrabold [font-stretch:125%]">
              {[orPlaceholder(audit.price, "PRICE"), audit.duration].filter(Boolean).join(" · ")}
            </p>
            <p className="mt-1.5 text-[16px] text-white/85">{audit.creditTerm.text}</p>
            <Link
              href="/contact?about=audit"
              className="mt-7 inline-block bg-sun px-6 py-4 font-bold text-ink hover:bg-white"
            >
              Book an audit
            </Link>
          </div>
          <div className="bg-daylight p-6 text-ink md:col-span-6 md:p-9">
            <h3 className="type-display text-[26px]">What we check</h3>
            <ol className="mt-5 grid gap-3.5 text-[16px]">
              {checks.map((c, i) => (
                <li key={c.title} className="grid grid-cols-[44px_minmax(0,1fr)] gap-3">
                  <b aria-hidden="true" className="text-2xl text-sign-red [font-stretch:125%]">
                    {i + 1}
                  </b>
                  <span>
                    <b>{c.title}</b> {c.text}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t-2 border-ink pt-4.5 text-[16px]">
              <b>You receive:</b> a photographed report, the five fixes that matter most, and a
              costed plan. Yours to keep, whether or not you hire us.
            </p>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="wrap py-16 md:py-24" aria-labelledby="packages-h">
        <div className="grid items-end gap-6 md:grid-cols-12 md:gap-8">
          <h2 id="packages-h" data-reveal="mask" className="type-display text-[30px] md:col-span-7 md:text-[clamp(36px,4.2vw,60px)]">
            Or start from your situation.
          </h2>
          <p className="text-muted md:col-span-5">
            Fixed scope, priced before we start. Every package includes all three practices,
            sized to the moment.
          </p>
        </div>
        <div data-stagger="" className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {packages.map((p) => (
            <article key={p.name} className="lift relative flex flex-col gap-3.5 border-2 border-ink bg-white p-6 md:p-7">
              {p.auditIncluded && (
                <PaintedTag text="Audit included" className="absolute -top-6 right-4 w-[150px]" />
              )}
              <h3 className="type-display text-[30px]">{p.name}</h3>
              <p className="text-[16px] text-muted">{p.long}</p>
              <ul className="list-disc pl-5 text-[16px] leading-[1.7]">
                {p.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="mt-auto border-t-2 border-ink pt-3.5 font-bold">
                {packageTerms(p.price, p.weeks)}
              </p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-muted">
          Something bigger or different?{" "}
          <Link href="/contact?about=custom" className="font-bold text-ink underline">
            Talk to us about a custom project
          </Link>
          . Agencies needing reliable design, build or content production:{" "}
          <Link href="/contact?about=partner" className="font-bold text-ink underline">
            partner with us
          </Link>
          .
        </p>
      </section>

      {/* Working terms */}
      <section className="bg-concrete py-16 md:py-24" aria-labelledby="terms-h">
        <div className="wrap">
          <h2 id="terms-h" data-reveal="mask" className="type-display text-[30px] md:text-[clamp(36px,4.2vw,60px)]">
            What working with us looks like
          </h2>
          <dl className="mt-10 grid gap-x-8 gap-y-7 text-[16px] sm:grid-cols-2">
            {workingTerms.map((t) => (
              <div key={t.title} className="border-t-2 border-ink pt-4">
                <dt className="text-[19px] font-bold">{t.title}</dt>
                <dd className="mt-1.5 text-muted">{t.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="wrap grid gap-8 py-16 md:grid-cols-12 md:py-24" aria-labelledby="faq-h">
        <h2 id="faq-h" data-reveal="mask" className="type-display text-[30px] md:col-span-4 md:text-[44px]">
          Questions
        </h2>
        <div className="md:col-span-8">
          {faqs.map((f, i) => (
            <details key={f.q} className={`group border-t-2 border-ink py-4.5 ${i === faqs.length - 1 ? "border-b-2" : ""}`}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="bg-ink py-14 text-white md:py-18">
        <div className="wrap flex flex-wrap items-center justify-between gap-6">
          <p className="type-display text-[32px] md:text-[44px]">Not sure where to start?</p>
          <div className="flex flex-wrap gap-3.5">
            <Link href="/contact?about=audit" className="bg-sun px-6 py-4 font-bold text-ink hover:bg-white">
              Book a Daylight Audit
            </Link>
            <Link
              href={message ?? "/contact"}
              className="border-2 border-white px-5.5 py-3.5 font-bold hover:bg-white hover:text-ink"
            >
              Message us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
