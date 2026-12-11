import type { WorkLabel } from "@/content/work/types";

/** The small colour key for each work label: cobalt, hibiscus, or an outline square. */
export function LabelMark({ label, className = "size-3" }: { label: WorkLabel; className?: string }) {
  const look =
    label === "client" ? "bg-cobalt" : label === "founding-partner" ? "bg-hibiscus" : "border-2 border-current";
  return <span aria-hidden="true" className={`inline-block shrink-0 ${look} ${className}`} />;
}
