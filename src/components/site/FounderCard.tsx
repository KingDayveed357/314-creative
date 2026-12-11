import { Photo } from "@/components/ui/Photo";
import { showDrafts } from "@/lib/draft";
import { displayName, type Founder } from "@/content/team";

const panels: Record<Founder["practice"], string> = {
  Brand: "bg-ink text-white",
  Digital: "bg-cobalt text-white",
  Content: "bg-sun text-ink",
};

/**
 * A founder on the Studio page. With a portrait: the photo. Without one: a typographic panel
 * naming the practice, which reads as deliberate rather than as a missing image.
 */
export function FounderCard({ founder, index }: { founder: Founder; index: number }) {
  const name = displayName(founder);
  const bio = founder.bio || (showDrafts ? "[Two lines in their own words: what they care about, what they've made.]" : "");
  return (
    <>
      {founder.portrait.src ? (
        <Photo picture={founder.portrait} ratio="4/5" sizes="(min-width: 768px) 30vw, 100vw" />
      ) : (
        <div
          className={`relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-6 md:p-7 ${panels[founder.practice]}`}
          aria-hidden="true"
        >
          <span className="text-[15px] font-bold opacity-80">0{index + 1}</span>
          <span className="type-display text-[clamp(44px,5.4vw,76px)] leading-[0.9]">{founder.practice}</span>
          <span className="text-[15px] font-bold">{founder.role}</span>
        </div>
      )}
      {name && <b className="mt-3.5 block text-[22px] [font-stretch:125%]">{name}</b>}
      <span className={`block text-[16px] font-bold text-cobalt ${name ? "" : "mt-3.5"}`}>Leads {founder.practice}</span>
      {bio && <p className="mt-2 text-[16px] text-muted">{bio}</p>}
    </>
  );
}
