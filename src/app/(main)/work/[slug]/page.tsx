import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PaintedNumeral } from "@/components/paint/Paint";
import { Photo } from "@/components/ui/Photo";
import { LabelMark } from "@/components/work/LabelMark";
import { caseStudies, getCaseStudy, nextCaseStudy, publishProblems } from "@/content/work";
import { labelNames, type CaseStudy } from "@/content/work/types";

export function generateStaticParams() {
  const slugs = caseStudies.map((cs) => ({ slug: cs.slug }));
  // Cache Components requires at least one result. Until a case study is published, this
  // stand-in slug matches nothing and renders the 404 page.
  return slugs.length ? slugs : [{ slug: "none-published" }];
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const cs = getCaseStudy((await params).slug);
  if (!cs) return {};
  return {
    title: cs.title,
    description: `${labelNames[cs.label]}. ${cs.summary}`,
    robots: cs.status === "draft" ? { index: false } : undefined,
  };
}

function SectionLabel({ n, children, tone = "text-cobalt" }: { n: string; children: string; tone?: string }) {
  return (
    <h2 className={`mb-2.5 text-sm font-bold tracking-[.02em] ${tone}`}>
      {n} · {children}
    </h2>
  );
}

function ResultsBlock({ cs }: { cs: CaseStudy }) {
  const r = cs.results;
  // Self-initiated work shows no business results at all.
  if (r.state === "not-applicable") return null;
  const measured = r.state === "measured" && r.approvedByClient;
  return (
    <section className="bg-ink py-16 text-white md:py-22">
      <div className="wrap grid gap-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <SectionLabel n={cs.findings?.length ? "05" : "04"} tone="text-sun">
            Results
          </SectionLabel>
          <p className="text-[16px] text-white/80">Measured, sourced, and approved by the client before publishing.</p>
        </div>
        <div className="md:col-span-8">
          {measured ? (
            <dl className="grid gap-6 sm:grid-cols-3">
              {r.items.map((item) => (
                <div key={item.measure} className="border-t-2 border-white pt-3.5">
                  <dd className="type-display text-5xl">{item.value}</dd>
                  <dt className="mt-2 text-[15px] text-white/85">{item.measure}</dt>
                  <dd className="mt-1 text-[13px] text-white/60">Source: {item.source}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="border-l-4 border-sun pl-3.5 text-xl">
              Results will be added {r.state === "pending" ? r.measureOn : "once the client has approved them"}.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const cs = getCaseStudy((await params).slug);
  if (!cs) notFound();
  const next = nextCaseStudy(cs.slug);
  const problems = cs.status === "draft" ? publishProblems(cs) : [];

  return (
    <article>
      {cs.status === "draft" && (
        <div className="bg-sun px-5 py-3 text-[15px]">
          <div className="mx-auto max-w-site">
            <b>Draft, visible only while developing.</b> Before it can be published: {problems.join("; ")}.
          </div>
        </div>
      )}

      <div className="wrap py-3">
        <Link href="/work" className="text-[16px] font-bold">
          ← All work
        </Link>
      </div>

      {/* Label banner: required on every case study */}
      <div className="border-y-2 border-ink">
        <p className="wrap flex flex-wrap items-center gap-3 py-3 text-[15px]">
          <LabelMark label={cs.label} className="size-3.5" />
          <b>{labelNames[cs.label]}.</b> {cs.labelNote}
        </p>
      </div>

      <header className="wrap pt-12 pb-10 md:pt-16 md:pb-12">
        <h1 className="type-display max-w-[12em] text-[44px] md:text-[clamp(48px,6.4vw,96px)]">{cs.title}</h1>
        <dl className="mt-10 grid grid-cols-2 gap-6 text-[16px] md:mt-11 md:grid-cols-4 md:gap-8">
          {[
            ["Type", labelNames[cs.label]],
            ["Practices", cs.practices.join(", ")],
            ["Team", cs.team],
            ["Dates", cs.dates],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="mb-2.5 text-sm font-bold tracking-[.02em]">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      <Photo picture={cs.hero} ratio="21/9" sizes="100vw" priority />

      <section className="wrap grid gap-6 pt-16 pb-14 md:grid-cols-12 md:gap-8 md:pt-24 md:pb-18">
        <div className="md:col-span-4">
          <SectionLabel n="01">The brief</SectionLabel>
        </div>
        <div className="md:col-span-8">
          <p className="type-display text-[26px] leading-[1.15] font-bold md:text-4xl">{cs.brief.lead}</p>
          {cs.brief.body.map((para) => (
            <p key={para} className="mt-6 text-muted">
              {para}
            </p>
          ))}
        </div>
      </section>

      {cs.findings && cs.findings.length > 0 && (
        <section className="bg-concrete py-16 md:py-22">
          <div className="wrap grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <SectionLabel n="02">What we found</SectionLabel>
              <p className="text-[16px] text-muted">From the Daylight Audit or field research.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 md:col-span-8">
              {cs.findings.map((f) => (
                <figure key={f.caption}>
                  <Photo picture={f.picture} ratio="1" sizes="(min-width: 768px) 20vw, 100vw" tint="bg-[#c9cdd3]" />
                  <figcaption className="mt-2.5 text-[15px]">{f.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="wrap pt-16 pb-14 md:pt-24 md:pb-18">
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <SectionLabel n={cs.findings?.length ? "03" : "02"}>Decisions</SectionLabel>
          </div>
          <p className="type-display text-[26px] leading-[1.15] font-bold md:col-span-8 md:text-4xl">
            {cs.decisions.length === 3 ? "Three decisions shaped everything." : "The decisions that shaped it."}
          </p>
        </div>
        <ol className="mt-10 grid gap-8 md:mt-11 md:grid-cols-3">
          {cs.decisions.map((d, i) => (
            <li key={d.title}>
              <PaintedNumeral n={i + 1} className="w-[72px]" />
              <b className="mt-1.5 block text-[21px]">{d.title}</b>
              <p className="mt-1.5 text-[16px] text-muted">{d.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pb-16 md:pb-24">
        <SectionLabel n={cs.findings?.length ? "04" : "03"}>The system</SectionLabel>
        <div className="grid gap-5 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <Photo picture={cs.system[0]} ratio="4/3" sizes="(min-width: 768px) 58vw, 100vw" />
          </div>
          <div className="grid gap-5 md:col-span-5 md:gap-8">
            <Photo picture={cs.system[1]} ratio="3/2" sizes="(min-width: 768px) 42vw, 100vw" />
            <Photo picture={cs.system[2]} ratio="3/2" sizes="(min-width: 768px) 42vw, 100vw" />
          </div>
          <div className="md:col-span-12">
            <Photo picture={cs.system[3]} ratio="16/7" sizes="100vw" />
          </div>
        </div>
      </section>

      <ResultsBlock cs={cs} />

      <section className="wrap grid gap-8 py-14 text-[16px] md:grid-cols-2 md:py-18">
        <div>
          <h2 className="mb-2.5 text-sm font-bold tracking-[.02em]">Credits</h2>
          <ul>
            {cs.credits.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        {next ? (
          <Link href={`/work/${next.slug}`} className="block md:text-right">
            <span className="mb-2.5 block text-sm font-bold tracking-[.02em]">Next</span>
            <span className="type-display text-[28px] md:text-[32px]">{next.title} →</span>
          </Link>
        ) : (
          <Link href="/contact" className="block md:text-right">
            <span className="mb-2.5 block text-sm font-bold tracking-[.02em]">Next</span>
            <span className="type-display text-[28px] md:text-[32px]">Start a project →</span>
          </Link>
        )}
      </section>
    </article>
  );
}
