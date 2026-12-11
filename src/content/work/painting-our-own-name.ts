import type { CaseStudy } from "./types";

/**
 * DRAFT. The identity project itself hasn't happened yet: it starts when the sign painter is
 * commissioned (SIGN_PAINTER_BRIEF.md). Fill in the brackets and add photographs as it runs,
 * then set status to "published".
 */
export const paintingOurOwnName: CaseStudy = {
  slug: "painting-our-own-name",
  title: "Painting our own name",
  label: "self-initiated",
  status: "draft",
  summary: "How a Port Harcourt sign painter and a strict grid made one identity.",
  labelNote: "Our own identity. No client involved.",
  practices: ["Brand", "Digital", "Content"],
  team: "[NAMES], with [SIGN PAINTER], sign painter",
  dates: "[START] to [END]",
  cover: { alt: "", placeholder: "Painting session, process photograph" },
  hero: { alt: "", placeholder: "The finished signboard in daylight (or a still from the loop)" },
  brief: {
    lead: "A new studio with no portfolio needed an identity that proves its point of view before any client does.",
    body: [
      "[Who it's for, and what had to be true.]",
      "[The constraint we set ourselves.]",
    ],
  },
  decisions: [
    { title: "Paint it, don't fake it", text: "[Why a real sign painter, not a brush font.]" },
    { title: "Strict underneath", text: "[Why one typeface, one grid, one colour field.]" },
    { title: "Once per screen", text: "[Why scarcity keeps the painted layer special.]" },
  ],
  system: [
    { alt: "", placeholder: "Painter at work" },
    { alt: "", placeholder: "Business card" },
    { alt: "", placeholder: "Social templates" },
    { alt: "", placeholder: "Website on a phone, in a hand, outdoors" },
  ],
  results: { state: "not-applicable" },
  credits: [
    "Lettering: [SIGN PAINTER], Port Harcourt",
    "Identity: [NAME]",
    "Website: [NAME]",
    "Photography and film: [NAME]",
  ],
};
