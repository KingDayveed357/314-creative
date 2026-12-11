import type { Metadata } from "next";
import Link from "next/link";
import { LabelMark } from "@/components/work/LabelMark";
import { WorkGrid } from "@/components/work/WorkGrid";
import { caseStudies } from "@/content/work";
import { labelMeaning, labelNames, type WorkLabel } from "@/content/work/types";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Work by 314 Creative, labelled honestly: client projects, founding partner projects and self-initiated work.",
};

const labels: WorkLabel[] = ["client", "founding-partner", "self-initiated"];

export default function WorkPage() {
  const entries = caseStudies.map(({ slug, title, label, status, summary, practices, cover, labelNote }) => ({
    slug,
    title,
    label,
    status,
    summary,
    practices,
    cover,
    labelNote,
  }));

  return (
    <>
      <section className="wrap grid items-end gap-6 pt-10 pb-10 md:grid-cols-12 md:gap-8 md:pt-18">
        <h1 className="type-display text-[44px] md:col-span-7 md:text-[clamp(48px,6vw,88px)]">
          Work, labelled honestly.
        </h1>
        <p className="text-muted md:col-span-5">
          We&apos;re a new studio. Everything here says exactly what it is: a client project, a founding
          partner project, or work we made for ourselves. Results appear only once they&apos;re measured.
        </p>
      </section>

      <WorkGrid entries={entries} />

      <section className="bg-ink py-14 text-white md:py-16" aria-labelledby="labels-h">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <h2 id="labels-h" data-reveal="mask" className="type-display text-[28px] md:col-span-4 md:text-[32px]">
            How we label work
          </h2>
          <dl className="grid gap-7 text-[15px] sm:grid-cols-3 md:col-span-8">
            {labels.map((l) => (
              <div key={l}>
                <LabelMark label={l} className={`mb-3 block h-1.5 w-7 ${l === "self-initiated" ? "border-0 bg-white" : ""}`} />
                <dt className="text-[17px] font-bold">{labelNames[l]}</dt>
                <dd className="mt-1.5 text-white/85">{labelMeaning[l]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap flex flex-wrap items-center justify-between gap-6 py-14 md:py-18">
        <p className="type-display text-[32px] md:text-[40px]">Want to be the next one?</p>
        <Link href="/contact" className="bg-ink px-6.5 py-4 font-bold text-white hover:bg-cobalt">
          Start a project
        </Link>
      </section>
    </>
  );
}
