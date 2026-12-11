import { paintingOurOwnName } from "./painting-our-own-name";
import type { CaseStudy } from "./types";

/** Every case study, newest first. Add new entries here. */
const all: CaseStudy[] = [paintingOurOwnName];

/** Drafts are visible while developing (`npm run dev`), never in a production build. */
const showDrafts = process.env.NODE_ENV !== "production";

/** Reasons an entry can't be published. Empty means it's ready. */
export function publishProblems(cs: CaseStudy): string[] {
  const problems: string[] = [];
  const text = JSON.stringify({ ...cs, cover: null, hero: null, system: null, findings: cs.findings?.map((f) => f.caption) });
  if (/\[[^\]]+\]/.test(text)) problems.push("contains [PLACEHOLDER] text");
  const pictures = [cs.cover, cs.hero, ...cs.system, ...(cs.findings ?? []).map((f) => f.picture)];
  if (pictures.some((p) => !p.src)) problems.push("has photographs still to take");
  if (pictures.some((p) => p.src && !p.alt)) problems.push("has photographs without alt text");
  if (cs.label === "self-initiated" && cs.results.state !== "not-applicable")
    problems.push("self-initiated work can't show business results");
  if (cs.label !== "self-initiated" && cs.results.state === "not-applicable")
    problems.push("client and partner work must say when results will be measured");
  if (cs.results.state === "measured" && !cs.results.approvedByClient)
    problems.push("results need the client's approval");
  return problems;
}

for (const cs of all) {
  if (cs.status !== "published") continue;
  const problems = publishProblems(cs);
  if (problems.length) {
    throw new Error(`Case study "${cs.slug}" is marked published but ${problems.join(", ")}.`);
  }
}

export const caseStudies = all.filter((cs) => cs.status === "published" || showDrafts);

export function getCaseStudy(slug: string) {
  return caseStudies.find((cs) => cs.slug === slug);
}

export function nextCaseStudy(slug: string) {
  if (caseStudies.length < 2) return undefined;
  const i = caseStudies.findIndex((cs) => cs.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
}
