/**
 * Facts about the studio. Anything in [BRACKETS] or empty is still to be supplied
 * by the founders; components hide or label missing values rather than inventing them.
 */
export const site = {
  name: "314 Creative",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "314 Creative designs and builds brands, websites and content as one system for ambitious businesses. Based in Port Harcourt.",
  location: "Port Harcourt",
  /** International format without +, e.g. "2348030000000". Empty until supplied. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /**
   * Promised reply time for enquiries, in working days. PROPOSAL from the design phase:
   * confirm the founders can keep it before launch.
   */
  replyWorkingDays: 2,
  nav: [
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/studio", label: "Studio" },
  ],
} as const;

export const foundingPartners = {
  /** e.g. "Friday 16 January". Empty hides the line on the page. */
  closingDate: process.env.NEXT_PUBLIC_FP_CLOSING_DATE ?? "",
  /** e.g. "Friday 30 January". */
  decisionDate: process.env.NEXT_PUBLIC_FP_DECISION_DATE ?? "",
  places: 4,
  /** Set to true once the founders' names are added to the team section. */
  teamNamesOnPage: false,
} as const;

export function whatsappLink(text?: string) {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
