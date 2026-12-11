import Image from "next/image";
import type { Picture } from "@/content/work/types";
import { PictureSlot } from "./PictureSlot";

/** A real photograph when it exists, otherwise a labelled slot describing the shot to take. */
export function Photo({
  picture,
  ratio,
  sizes,
  tint,
  priority,
}: {
  picture: Picture;
  ratio: string;
  sizes: string;
  tint?: string;
  priority?: boolean;
}) {
  if (!picture.src) return <PictureSlot label={picture.placeholder} ratio={ratio} tint={tint} />;
  return (
    <div className="relative w-full overflow-hidden bg-concrete-deep" style={{ aspectRatio: ratio }}>
      <Image src={picture.src} alt={picture.alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
