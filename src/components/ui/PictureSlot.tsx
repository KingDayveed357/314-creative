/**
 * Placeholder for a real photograph that hasn't been taken yet. Replace with next/image once
 * the photo exists. Never fill these with stock or generated images of "our team" or "our work".
 */
export function PictureSlot({
  label,
  ratio,
  tint = "bg-concrete-deep",
}: {
  label: string;
  ratio: string;
  tint?: string;
}) {
  return (
    <div
      className={`${tint} flex w-full items-center justify-center p-4 text-center text-[15px] text-muted`}
      style={{ aspectRatio: ratio }}
      aria-hidden="true"
      data-photo-needed={label}
    >
      {label}
    </div>
  );
}
