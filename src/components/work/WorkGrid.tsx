"use client";

import Link from "next/link";
import { useState } from "react";
import { PaintedStroke } from "@/components/paint/Paint";
import { Photo } from "@/components/ui/Photo";
import { labelNames, type CaseStudy, type WorkLabel } from "@/content/work/types";
import { LabelMark } from "./LabelMark";

type Entry = Pick<CaseStudy, "slug" | "title" | "label" | "status" | "summary" | "practices" | "cover" | "labelNote">;

// Alternating spans after the first, wide entry, so the grid never reads as a row of identical cards.
const pairSpans: [string, string][] = [
  ["md:col-span-5", "md:col-span-7 md:self-end"],
  ["md:col-span-7", "md:col-span-5 md:self-end"],
];

function Card({ entry, span, ratio }: { entry: Entry; span: string; ratio: string }) {
  return (
    <Link href={`/work/${entry.slug}`} className={`group block ${span}`}>
      <div className="relative">
        <Photo picture={entry.cover} ratio={ratio} sizes="(min-width: 768px) 60vw, 100vw" />
        {entry.status === "draft" && (
          <span className="absolute top-3 left-3 bg-sun px-2.5 py-1 text-[13px] font-bold">
            Draft: not on the live site
          </span>
        )}
      </div>
      <div className="mt-3.5 flex flex-wrap items-baseline justify-between gap-3">
        <b className="text-[22px] [font-stretch:125%] group-hover:underline md:text-2xl">{entry.title}</b>
        <span className="flex items-center gap-2 border-2 border-ink px-2.5 py-0.5 text-sm">
          <LabelMark label={entry.label} />
          {labelNames[entry.label]}
        </span>
      </div>
      <p className="mt-1.5 text-[16px] text-muted">
        {entry.summary} {entry.practices.join(", ")}.
      </p>
    </Link>
  );
}

function ComingPanel() {
  return (
    <div className="flex flex-col justify-between gap-6 bg-concrete p-7 md:col-span-4">
      <div>
        <PaintedStroke className="w-[90px]" />
        <p className="type-display mt-2.5 text-[26px]">Coming as they ship</p>
        <p className="mt-3 text-[16px] text-muted">
          Founding partner projects appear here once they&apos;re finished and each owner has approved
          publication.
        </p>
      </div>
      <Link href="/founding-partners" className="text-[16px] font-bold underline">
        About the programme →
      </Link>
    </div>
  );
}

export function WorkGrid({ entries }: { entries: Entry[] }) {
  const labels = (["client", "founding-partner", "self-initiated"] as WorkLabel[]).filter((l) =>
    entries.some((e) => e.label === l),
  );
  const [filter, setFilter] = useState<WorkLabel | "all">("all");
  const shown = filter === "all" ? entries : entries.filter((e) => e.label === filter);
  const [first, ...rest] = shown;

  return (
    <>
      {labels.length > 1 && (
        <div role="group" aria-label="Filter work" className="wrap flex flex-wrap gap-2.5 pb-10 text-[15px]">
          {(["all", ...labels] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={filter === l}
              onClick={() => setFilter(l)}
              className="flex items-center gap-2 border-2 border-ink px-4 py-2.5 font-bold aria-pressed:bg-ink aria-pressed:text-white"
            >
              {l !== "all" && <LabelMark label={l} />}
              {l === "all" ? "All" : labelNames[l]}
            </button>
          ))}
        </div>
      )}

      <section className="wrap pb-16 md:pb-24" aria-label="Projects">
        <div className="grid gap-8 md:grid-cols-12">
          {first ? (
            <Card entry={first} span="md:col-span-8" ratio="16/10" />
          ) : (
            <div className="flex items-center border-2 border-dashed border-ink/40 p-8 md:col-span-8">
              <p className="max-w-[28em] text-muted">
                Nothing published yet. Our first projects are underway, and each appears here only
                once it&apos;s finished and labelled for what it is.
              </p>
            </div>
          )}
          <ComingPanel />
        </div>
        {Array.from({ length: Math.ceil(rest.length / 2) }, (_, row) => {
          const spans = pairSpans[row % 2];
          return (
            <div key={row} className="mt-14 grid gap-8 md:grid-cols-12">
              {rest.slice(row * 2, row * 2 + 2).map((e, i) => (
                <Card key={e.slug} entry={e} span={spans[i]} ratio={i === 0 && row % 2 === 0 ? "4/5" : "16/11"} />
              ))}
            </div>
          );
        })}
      </section>
    </>
  );
}
