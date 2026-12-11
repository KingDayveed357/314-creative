/**
 * Missing content (a price, a name, a photo) shows as a highlighted [PLACEHOLDER] while
 * developing, so it's easy to spot, and is left out of production builds, so visitors never
 * see brackets or empty grey boxes. See /launch-check (development only) for the full list.
 *
 * Unconfirmed commitments are different: their draft bars stay visible in production too,
 * because they must be resolved, not hidden.
 */
export const showDrafts = process.env.NODE_ENV !== "production";

/** The value if set; otherwise "[LABEL]" in development and null in production. */
export function orPlaceholder(value: string, label: string): string | null {
  if (value) return value;
  return showDrafts ? `[${label}]` : null;
}
