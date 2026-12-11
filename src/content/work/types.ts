/**
 * Case study content model. The rules from WEBSITE_PLAN.md are built into the types and
 * checked in ./index.ts before anything is published:
 *  - every entry carries one of three labels, shown on the card and as a banner;
 *  - self-initiated work never shows business results;
 *  - client and founding-partner results appear only when measured AND approved by the client;
 *  - a published entry may not contain [PLACEHOLDERS] or missing photographs.
 */

export type WorkLabel = "client" | "founding-partner" | "self-initiated";
export type Practice = "Brand" | "Digital" | "Content";

/** A photograph. Until `src` exists, `placeholder` describes the shot to take. */
export type Picture = {
  src?: string;
  alt: string;
  placeholder: string;
};

export type Results =
  | { state: "not-applicable" } // self-initiated work
  | { state: "pending"; measureOn: string } // e.g. "60 days after launch"
  | {
      state: "measured";
      approvedByClient: boolean;
      items: { value: string; measure: string; source: string }[];
    };

export type CaseStudy = {
  slug: string;
  title: string;
  label: WorkLabel;
  /** "draft" entries are shown only while developing, never on the live site. */
  status: "draft" | "published";
  /** One line for cards: what the project was. */
  summary: string;
  /** Shown after the label in the banner, e.g. "Our own identity. No client involved." */
  labelNote: string;
  practices: Practice[];
  team: string;
  dates: string;
  cover: Picture;
  hero: Picture;
  brief: { lead: string; body: string[] };
  findings?: { picture: Picture; caption: string }[];
  decisions: { title: string; text: string }[];
  system: [Picture, Picture, Picture, Picture];
  results: Results;
  credits: string[];
};

export const labelNames: Record<WorkLabel, string> = {
  client: "Client project",
  "founding-partner": "Founding partner project",
  "self-initiated": "Self-initiated",
};

export const labelMeaning: Record<WorkLabel, string> = {
  client: "Paid work, published with the client's approval.",
  "founding-partner": "Real businesses we worked with free in our first programme.",
  "self-initiated": "Briefs we set ourselves, to show how we think. No client involved.",
};
