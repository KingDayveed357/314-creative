import type { Metadata } from "next";
import Link from "next/link";
import { PaintedText } from "@/components/paint/Paint";
import { Photo } from "@/components/ui/Photo";
import { displayName, founders } from "@/content/team";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "314 Creative is three founders who each lead one practice: brand, digital and content. Based in Port Harcourt, working anywhere.",
};

const beliefs = [
  { title: "Start where customers are.", text: "We walk the real path before we design anything." },
  { title: "One system, not three suppliers.", text: "Identity, site and content share one set of rules." },
  { title: "Craft you can see.", text: "A visible human hand, credited." },
  { title: "Built to work.", text: "Fast on weak data, readable in sunlight." },
  { title: "Proof, not claims.", text: "We publish results only once they're measured." },
];

// Staggered on wide screens so the three portraits read as people, not a row of cards.
const stagger = ["", "md:mt-18", "md:mt-36"];

export default function StudioPage() {
  return (
    <>
      <section className="wrap grid items-end gap-6 pt-10 pb-12 md:grid-cols-12 md:gap-8 md:pt-18 md:pb-16">
        <h1 className="type-display text-[44px] md:col-span-7 md:text-[clamp(48px,6vw,88px)]">
          A small studio, on purpose.
        </h1>
        <p className="text-muted md:col-span-5">
          314 Creative is three founders who each lead one practice, working with named
          collaborators when a project needs more. You always know who&apos;s doing the work.
        </p>
      </section>

      <section className="wrap pb-16 md:pb-24" aria-label="Founders">
        <ul className="grid gap-12 sm:grid-cols-2 md:grid-cols-3 md:gap-8">
          {founders.map((f, i) => (
            <li key={f.practice} className={stagger[i]}>
              <Photo picture={f.portrait} ratio="4/5" sizes="(min-width: 768px) 30vw, 100vw" tint="bg-[#c9cdd3]" />
              <b className="mt-3.5 block text-[22px] [font-stretch:125%]">{displayName(f)}</b>
              <span className="block text-[16px] font-bold text-cobalt">Leads {f.practice}</span>
              <p className="mt-2 text-[16px] text-muted">{f.bio || "[Two lines in their own words: what they care about, what they've made.]"}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* The one painted element on this screen */}
      <section className="bg-cobalt py-16 text-white md:py-22" aria-labelledby="beliefs-h">
        <div className="wrap grid gap-8 md:grid-cols-12">
          <h2 id="beliefs-h" className="md:col-span-5">
            <PaintedText text="What we believe" tone="onCobalt" size={68} className="w-full max-w-[520px]" />
          </h2>
          <ol className="grid gap-4.5 md:col-span-7">
            {beliefs.map((b) => (
              <li key={b.title} className="border-t-2 border-white pt-3.5">
                <b>{b.title}</b> {b.text}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wrap grid items-center gap-8 py-16 md:grid-cols-12 md:py-22">
        <div className="md:col-span-6">
          <Photo
            picture={{ alt: "", placeholder: "Where we work: real workspace or a street in Port Harcourt" }}
            ratio="3/2"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="md:col-span-6">
          <h2 className="type-display text-[32px] md:text-[40px]">Port Harcourt, working anywhere.</h2>
          <p className="mt-4.5 text-muted">
            We&apos;re based in Port Harcourt and work in West Africa Time, which overlaps with the UK and
            Europe for most of the working day.
          </p>
          <Link href="/collective" className="mt-5.5 inline-block font-bold underline">
            Join the creative collective →
          </Link>
        </div>
      </section>
    </>
  );
}
