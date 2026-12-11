import { showDrafts } from "@/lib/draft";
import type { Picture } from "./work/types";

/**
 * The three founders. Names, bios and photos are empty until the founders supply them;
 * pages show [NAME] while developing and leave the name out in production.
 * Without a portrait, the Studio page shows a typographic card instead of an empty photo slot.
 * Bios should be in their own words.
 */
export type Founder = {
  name: string;
  practice: "Brand" | "Digital" | "Content";
  /** Short role used on the homepage. */
  role: string;
  /** Role as the Founding Partners campaign describes it. */
  campaignRole: string;
  /** Two lines in their own words. */
  bio: string;
  portrait: Picture;
};

export const founders: Founder[] = [
  {
    name: "",
    practice: "Brand",
    role: "Brand strategy and identity",
    campaignRole: "Brand designer and strategist",
    bio: "",
    portrait: { alt: "", placeholder: "Portrait in daylight, at work" },
  },
  {
    name: "",
    practice: "Digital",
    role: "Engineering, websites and apps",
    campaignRole: "Engineer and developer",
    bio: "",
    portrait: { alt: "", placeholder: "Portrait in daylight, at work" },
  },
  {
    name: "",
    practice: "Content",
    role: "Content strategy and production",
    campaignRole: "Content creator",
    bio: "",
    portrait: { alt: "", placeholder: "Portrait in daylight, at work" },
  },
];

export const teamNamed = founders.every((f) => f.name);
/** The name, "[NAME]" while developing, or null in production (the line is left out). */
export const displayName = (f: Founder) => f.name || (showDrafts ? "[NAME]" : null);
