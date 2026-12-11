/** Choices on the enquiry form, shared by the form and its server action. */
export const situations = [
  "Opening",
  "Outgrown",
  "Relaunch",
  "I'd like an audit first",
  "Agency partnership",
  "Not sure",
] as const;
export const needs = ["Brand", "Website", "Content", "All three"] as const;
export const timings = ["Within a month", "1–3 months", "3–6 months", "Just exploring"] as const;

/** ?about= values from links elsewhere on the site, mapped to a situation. */
export const aboutToSituation: Record<string, (typeof situations)[number]> = {
  audit: "I'd like an audit first",
  partner: "Agency partnership",
  custom: "Not sure",
  opening: "Opening",
  outgrown: "Outgrown",
  relaunch: "Relaunch",
};
