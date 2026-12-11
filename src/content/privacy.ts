/**
 * Facts behind the privacy notice (/privacy). The copy itself is in app/(main)/privacy/page.tsx.
 *
 * DRAFT. Written from what the three forms actually collect and where the data goes, checked
 * against secondary summaries of Nigeria's Data Protection Act 2023 and the NDPC's General
 * Application and Implementation Directive (GAID) 2025, not the primary texts. Have it reviewed,
 * ideally by a lawyer, before launch. Empty values show as [PLACEHOLDERS] on the page.
 */

export const privacyFacts = {
  /** The registered business name, e.g. as on the CAC certificate. Empty until supplied. */
  legalName: "",
  /** A postal or registered address. Empty until supplied. */
  address: "",
  /** Who hosts the site once chosen, e.g. "Vercel" or "Cloudflare". Empty until chosen. */
  hostingProvider: "",
  /** Set when the founders approve this notice, e.g. "11 December 2026". */
  lastUpdated: "",
  /** Most time we take to act on a privacy request. PROPOSAL. */
  requestDays: 30,
  requestDaysConfirmed: false,
};

export type Retention = { what: string; keep: string; confirmed: boolean };

/** How long each kind of record is kept. All PROPOSALS except where marked confirmed. */
export const retention: Retention[] = [
  {
    what: "Founding Partner applications",
    keep: "12 months after the selection decision, then deleted. If you become a partner, we keep what the project needs for as long as the agreement and our tax records require.",
    confirmed: false,
  },
  {
    what: "Project enquiries",
    keep: "12 months after our last reply if no project follows. If we work together, it becomes part of the project record, kept for as long as our contract and tax records require.",
    confirmed: false,
  },
  {
    what: "Collective applications",
    keep: "12 months after our decision, then deleted, unless you ask us to keep you on file for future projects.",
    confirmed: false,
  },
  {
    what: "Emails and WhatsApp messages",
    keep: "Deleted along with the record they belong to.",
    confirmed: false,
  },
];

/** Commitments the notice makes that the founders must be able to keep. */
export const commitments = [
  { label: "only the three founders can open the records", confirmed: false },
  { label: "two-step verification on the studio Google account", confirmed: false },
  { label: "collaborators get only what a project needs", confirmed: false },
];

export function unconfirmedPrivacy(): string[] {
  const out: string[] = [];
  if (!privacyFacts.legalName) out.push("registered business name");
  if (!privacyFacts.address) out.push("address");
  if (!privacyFacts.hostingProvider) out.push("hosting provider");
  if (retention.some((r) => !r.confirmed)) out.push("how long we keep each record");
  if (!privacyFacts.requestDaysConfirmed) out.push(`acting on requests within ${privacyFacts.requestDays} days`);
  for (const c of commitments) if (!c.confirmed) out.push(c.label);
  if (!privacyFacts.lastUpdated) out.push("date of approval");
  return out;
}
