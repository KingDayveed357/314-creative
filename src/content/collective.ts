/**
 * The Creative Collective: roles and terms for collaborators. Anything with
 * `confirmed: false` is a proposal from the design phase. The Collective page shows a draft
 * bar listing every unconfirmed item until the founders confirm or rewrite it.
 */

export const roles = {
  confirmed: false,
  list: [
    { name: "Photographer", text: "Documentary, daylight, people and places." },
    { name: "Motion designer", text: "Type and brand animation for social and web." },
    { name: "Video editor", text: "Short-form, fast turnaround, good taste." },
    { name: "Copywriter", text: "Clear, warm, specific. English; Pidgin a plus." },
  ],
};

export const terms = [
  {
    title: "Paid per project",
    text: "Every client project you work on is paid, at a rate agreed in writing before you start.",
    confirmed: true, // founder, 2026-12-11: "Collaborators will be paid per project"
  },
  {
    title: "Profit sharing: not decided yet",
    text: "We haven't settled whether long-term collaborators will share profits. We'll tell you when we have.",
    confirmed: true, // states the founders' actual position
  },
  {
    title: "Credit, always",
    text: "Your name on every piece you made, on our site and in our case studies.",
    confirmed: false,
  },
  {
    title: "Ownership",
    text: "", // to be written with a lawyer
    confirmed: false,
  },
  {
    title: "Quality bar",
    text: "Every piece is reviewed by the founder who leads that practice before a client sees it.",
    confirmed: false,
  },
  {
    title: "No unpaid tests",
    text: "We judge your portfolio, not free work.",
    confirmed: false,
  },
];

/** Working days to reply to every applicant. Empty until the founders commit to one. */
export const replyTime = "";

export const disciplines = ["Photography", "Motion", "Video editing", "Copywriting", "Other"] as const;

export function unconfirmed(): string[] {
  const items: string[] = [];
  if (!roles.confirmed) items.push("the roles we're looking for");
  for (const t of terms) if (!t.confirmed) items.push(`"${t.title}"`);
  if (!replyTime) items.push("how quickly we reply");
  return items;
}
