import { orPlaceholder } from "@/lib/draft";

/**
 * What 314 Creative sells, in one place, so the homepage and Services page never disagree.
 *
 * Prices and durations are empty until the founders set them; the pages show [PRICE] and
 * [WEEKS] meanwhile. Terms marked `approved: false` are proposals from the design phase
 * (WEBSITE_PLAN.md) and must be confirmed before launch.
 */

export const audit = {
  price: "", // e.g. "₦150,000"
  duration: "about two weeks",
  creditTerm: { text: "The fee is credited in full if you go on to a package within 60 days.", approved: false },
};

export type Package = {
  name: "Opening" | "Outgrown" | "Relaunch";
  short: string;
  long: string;
  includes: string[];
  price: string;
  weeks: string;
  auditIncluded?: boolean;
};

export const packages: Package[] = [
  {
    name: "Opening",
    short: "A new business that needs a name to stand behind: identity, a working site and launch content.",
    long: "For a new business that needs a name customers can trust from day one.",
    includes: [
      "Brand strategy and identity",
      "Signage and launch print",
      "A website with one working function",
      "Launch content and a 30-day plan",
    ],
    price: "",
    weeks: "",
  },
  {
    name: "Outgrown",
    short: "The business has grown; the presence hasn't. We bring every touchpoint up to the company you are now.",
    long: "The business has grown. Its brand, site and feed still look like year one.",
    includes: [
      "Daylight Audit",
      "Identity refresh across every touchpoint",
      "Website rebuild with booking or ordering",
      "Content system and photography",
    ],
    price: "",
    weeks: "",
    auditIncluded: true,
  },
  {
    name: "Relaunch",
    short: "New direction, new market or new audience. Strategy first, then the full system.",
    long: "A new direction, market or audience. Strategy first, then the whole system.",
    includes: [
      "Positioning workshop",
      "New identity system",
      "Website and campaign",
      "Launch content and measurement",
    ],
    price: "",
    weeks: "",
  },
];

/** Working terms shown on the Services page. */
export const workingTerms = [
  { title: "One brief, one page", text: "Agreed before work starts: who it's for, what must change, how we'll measure it.", approved: true },
  { title: "Two review points", text: "You see direction early and the finished system before launch. No surprises at the end.", approved: true },
  { title: "Clear payment terms", text: "A deposit to start, the balance at launch. Written scope, written changes.", approved: false },
  { title: "You own the work", text: "Final files, logins and source handed over on full payment.", approved: false },
];

/** "From ₦…" when set; "[PRICE]" while developing; null in production (the line is left out). */
export function priceLabel(price: string) {
  const p = orPlaceholder(price, "PRICE");
  return p && `From ${p}`;
}

export function weeksLabel(weeks: string) {
  const w = orPlaceholder(weeks, "WEEKS");
  return w && `${w} weeks`;
}

/** Price and duration for a package card, or a neutral line when neither is set. */
export function packageTerms(price: string, weeks: string) {
  return [priceLabel(price), weeksLabel(weeks)].filter(Boolean).join(" · ") || "Priced on request";
}

/**
 * Budget ranges offered on the enquiry form. Empty until the founders set prices; while
 * empty, the form leaves the budget question out rather than showing made-up ranges.
 */
export const budgetRanges: string[] = [];
