import type React from "react";
import Link from "next/link";
import { PaintedNumeral, PaintedText } from "@/components/paint/Paint";
import { HeroVisual } from "@/components/home/HeroVisual";
import { DriftDiagram } from "@/components/home/DriftDiagram";
import { Photo } from "@/components/ui/Photo";
import { LabelMark } from "@/components/work/LabelMark";
import { caseStudies } from "@/content/work";
import { founders } from "@/content/team";
import { OneSystem } from "@/components/home/OneSystem";
import { labelNames } from "@/content/work/types";
import { audit, packages, priceLabel } from "@/config/offer";

const headline = ["Work", "that", "holds", "up", "in", "daylight."];

const practiceStory = {
  Brand: {
    title: "Brand",
    text: "A clear identity: name, mark, colours and type that work on a signboard and a profile picture.",
  },
  Digital: {
    title: "Website",
    text: "A fast site built for phones and weak data, with the feature that earns: ordering, booking or enquiries.",
  },
  Content: {
    title: "Content",
    text: "Posts, photos and templates in the same system, so your feed looks like the business you are.",
  },
} as const;

const steps = [
  { title: "Walk the path", text: "We visit, observe and test every place a customer meets you." },
  { title: "Agree the brief", text: "One page: who it's for, what must change, how we'll measure it." },
  { title: "Make it together", text: "Identity, site and content designed side by side, with your reviews built in." },
  { title: "Launch and measure", text: "Everything goes live together; sixty days later we check the numbers with you." },
];

export default function HomePage() {
  const featured = caseStudies[0];
  return (
    <>
      {/* Hero */}
      <section className="wrap grid items-end gap-8 pt-6 pb-16 md:grid-cols-12 md:gap-8 md:pt-10 md:pb-20">
        <div className="md:col-span-7">
          <h1 className="type-display text-[44px] md:text-[clamp(52px,7vw,104px)]">
            {headline.map((word, i) => (
              <span key={i}>
                <span className="hero-word" style={{ "--i": i } as React.CSSProperties}>
                  <span className={i === headline.length - 1 ? "daylight" : undefined}>{word}</span>
                </span>{" "}
              </span>
            ))}
          </h1>
          <p className="hero-after mt-6 max-w-[30em] text-[17px] md:mt-8 md:text-xl">
            314 Creative designs and builds brands, websites and content as one system for ambitious
            businesses. Tested where customers actually meet you, and measured by what changes.
          </p>
          <div className="hero-after mt-8 flex flex-wrap gap-3.5" style={{ "--delay": "1150ms" } as React.CSSProperties}>
            <Link href="/contact" className="bg-ink px-6 py-4 font-bold text-white hover:bg-cobalt">
              Start a project
            </Link>
            <Link href="/services#audit" className="border-2 border-ink px-6 py-3.5 font-bold hover:bg-concrete">
              Book a Daylight Audit
            </Link>
          </div>
        </div>
        <div className="md:col-span-5">
          <HeroVisual />
        </div>
      </section>

      {/* Fascia band: the one painted element on this screen */}
      <section className="bg-cobalt py-8 text-white md:py-11">
        <div className="wrap grid items-center gap-4 md:grid-cols-12 md:gap-8">
          <div data-reveal="brush" className="md:col-span-5">
            <PaintedText text="One system" tone="onCobalt" className="w-60 md:w-full" />
          </div>
          <p data-reveal="" className="text-[17px] md:col-span-7 md:text-[22px] md:leading-[1.45]">
            Brand, website and content designed together by one team, so your signboard, your
            chats, your feed and your site finally look like the same business.
          </p>
        </div>
      </section>

      {/* Drift */}
      <section className="wrap py-16 md:py-24">
        <div className="grid items-end gap-6 md:grid-cols-12 md:gap-8">
          <h2 data-reveal="mask" className="type-display text-[30px] md:col-span-7 md:text-[clamp(36px,4.2vw,60px)]">
            Customers meet you in five places. Do they meet the same business?
          </h2>
          <p className="text-muted md:col-span-5">
            Most growing businesses were built one touchpoint at a time, by different people. We
            call the result drift, and it quietly costs trust.
          </p>
        </div>
        <DriftDiagram />
      </section>

      {/* Ways to buy */}
      <section className="bg-concrete py-16 md:py-24">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <div data-reveal="" className="flex flex-col gap-4 bg-ink p-7 text-white md:col-span-5 md:p-10">
            <p className="text-[15px] text-white/80">Start here</p>
            <h2 data-reveal="mask" className="type-display text-[32px] md:text-[44px]">Daylight Audit</h2>
            <p className="text-white/85">
              We walk your customer&apos;s real path across every touchpoint, test your site on a
              mid-range phone, and give you a clear report with priorities and a costed plan.
            </p>
            {priceLabel(audit.price) && <p className="font-bold">{priceLabel(audit.price)}</p>}
            <Link href="/services#audit" className="mt-2 self-start bg-sun px-5 py-3.5 font-bold text-ink">
              Book an audit
            </Link>
          </div>
          <div className="md:col-span-7">
            <h2 data-reveal="mask" className="type-display mb-3 text-[28px] md:text-4xl">Or choose your situation</h2>
            <ul data-stagger="">
              {packages.map((p, i) => (
                <li
                  key={p.name}
                  className={`grid gap-2 border-t-2 border-ink py-5 md:grid-cols-[180px_minmax(0,1fr)_auto] md:items-baseline md:gap-5 ${i === packages.length - 1 ? "border-b-2" : ""}`}
                >
                  <b className="text-2xl [font-stretch:125%]">{p.name}</b>
                  <span>{p.short}</span>
                  <span className="whitespace-nowrap">{priceLabel(p.price)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="wrap py-16 md:py-24">
        <h2 data-reveal="mask" className="type-display text-[30px] md:text-[clamp(36px,4.2vw,60px)]">How a project runs</h2>
        <ol data-stagger="" className="mt-10 grid gap-8 sm:grid-cols-2 md:mt-12 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[56px_minmax(0,1fr)] gap-3 md:block">
              <PaintedNumeral n={i + 1} className="w-12 md:w-[72px]" />
              <div>
                <b className="block text-xl md:mt-2 md:text-[22px]">{s.title}</b>
                <p className="mt-1 text-[16px] text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Work: honest labels only */}
      <section className="wrap pb-16 md:pb-24">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <h2 data-reveal="mask" className="type-display text-[30px] md:col-span-6 md:text-[clamp(36px,4.2vw,60px)]">Work</h2>
          <p className="text-muted md:col-span-6">
            Every piece is labelled for what it is. Client projects appear here as they ship and
            their owners approve.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-12">
          {featured ? (
            <Link href={`/work/${featured.slug}`} className="group block md:col-span-8">
              <Photo picture={featured.cover} ratio="16/10" sizes="(min-width: 768px) 60vw, 100vw" />
              <span className="mt-3.5 flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-2 border-2 border-ink px-2.5 py-0.5 text-[13px]">
                  <LabelMark label={featured.label} />
                  {labelNames[featured.label]}
                </span>
                <b className="group-hover:underline">{featured.title}</b>
                {featured.status === "draft" && <span className="bg-sun px-2 text-[13px] font-bold">Draft</span>}
              </span>
            </Link>
          ) : (
            <div className="flex items-center border-2 border-dashed border-ink/40 p-8 md:col-span-8">
              <p className="max-w-[28em] text-muted">
                Our first projects are underway. Each appears here once it&apos;s finished and labelled
                for what it is.
              </p>
            </div>
          )}
          <div className="flex flex-col justify-between gap-6 bg-concrete p-7 md:col-span-4">
            <div>
              <p className="type-display text-2xl">Coming as they ship</p>
              <p className="mt-3 text-[16px] text-muted">
                Founding partner projects appear here once they&apos;re finished and each owner has
                approved publication.
              </p>
            </div>
            <Link href="/work" className="font-bold underline">
              See all work
            </Link>
          </div>
        </div>
      </section>

      {/* One system: what the three practices make together (replaces founder portraits) */}
      <OneSystem
        steps={founders.map((f, i) => ({
          n: `0${i + 1}`,
          title: practiceStory[f.practice].title,
          text: practiceStory[f.practice].text,
          lead: f.name || null,
        }))}
      />

      {/* Founding Partners: campaign colours, endorsed */}
      <section className="relative bg-hibiscus py-14 text-white md:py-16">
        <div aria-hidden="true" className="zigzag-top absolute inset-x-0 -top-[21px] h-[22px] bg-hibiscus" />
        <div className="wrap grid items-center gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <p className="mb-2.5 text-[15px]">Founding Partners, by 314 Creative</p>
            <p className="font-sign text-[38px] leading-none font-black md:text-[56px]">
              Four Port Harcourt businesses get a brand, website and content. Free.
            </p>
          </div>
          <div className="md:col-span-5">
            <p>Our founding programme has its own page and its own look. It&apos;s how we&apos;re earning our first proof.</p>
            <Link
              href="/founding-partners"
              className="mt-5 inline-block rounded-full bg-campaign-sun px-5 py-3.5 font-bold text-plum"
            >
              See the programme
            </Link>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="wrap grid gap-8 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-7">
          <h2 data-reveal="mask" className="type-display text-[30px] md:text-[clamp(36px,4.2vw,60px)]">Start with a conversation.</h2>
          <p className="mt-6 max-w-[34em] text-muted">
            Tell us where you are. We reply within two working days, and if we&apos;re not the right
            fit, we&apos;ll say so.
          </p>
        </div>
        <div className="flex flex-col gap-3 self-end md:col-span-5">
          <Link href="/contact" className="bg-ink px-6 py-4 text-center font-bold text-white hover:bg-cobalt">
            Send an enquiry
          </Link>
          <Link href="/services#audit" className="border-2 border-ink px-6 py-3.5 text-center font-bold">
            Book a Daylight Audit
          </Link>
        </div>
      </section>
    </>
  );
}
