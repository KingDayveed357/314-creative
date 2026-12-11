"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export type Step = { n: string; title: string; text: string; lead: string | null };

/**
 * "Three practices. One team. One system." Replaces founder portraits on the homepage: instead
 * of showing faces we don't have photos of yet, it shows what the three of us make together.
 *
 * Desktop with motion: the section pins and, as you scroll, a made-up business gets its brand,
 * then its website, then its content, each built from the same mark, colours and type.
 * Phones and reduced motion: the finished composition, no pinning.
 */
export function OneSystem({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const items = q("[data-step]");
        const setActive = (index: number) =>
          items.forEach((el, i) => el.classList.toggle("is-active", i === index));
        setActive(0);

        const tl = gsap.timeline({ defaults: { ease: "power2.out", duration: 1 } });
        tl.from(q(".os-brand > *"), { y: 40, opacity: 0, stagger: 0.18 })
          .from(q(".os-swatch"), { scaleY: 0, transformOrigin: "bottom", stagger: 0.08 }, "<0.3")
          .addLabel("site", "+=0.4")
          .from(q(".os-phone"), { yPercent: 70, rotate: 8, opacity: 0, duration: 1.4 }, "site")
          .from(q(".os-screen > *"), { opacity: 0, y: 14, stagger: 0.12 }, "site+=0.7")
          .addLabel("content", "+=0.4")
          .from(q(".os-post"), { x: -120, y: 40, rotate: -18, opacity: 0, stagger: 0.2, duration: 1.2 }, "content")
          .from(q(".os-caption"), { opacity: 0, y: 12 }, "+=0.2");

        const site = tl.labels.site / tl.duration();
        const content = tl.labels.content / tl.duration();

        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.6,
          animation: tl,
          onUpdate: (self) => setActive(self.progress < site ? 0 : self.progress < content ? 1 : 2),
        });
        return () => items.forEach((el) => el.classList.remove("is-active"));
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="one-system overflow-hidden bg-concrete" aria-labelledby="system-h">
      <div className="wrap grid gap-10 py-16 md:grid-cols-12 md:gap-8 md:py-24 min-[900px]:min-h-svh min-[900px]:items-center min-[900px]:py-10">
        <div className="md:col-span-5">
          <h2 id="system-h" className="type-display text-[30px] md:text-[clamp(36px,4vw,56px)]">
            Three practices. One team. One system.
          </h2>
          <p className="mt-5 text-muted">
            You work directly with the people doing the work, and everything we make shares one set
            of rules.
          </p>
          <ol className="mt-8 grid gap-1">
            {steps.map((s) => (
              <li key={s.n} data-step className="os-step border-t-2 border-ink py-4">
                <span className="flex items-baseline gap-3">
                  <span className="text-[15px] font-bold text-cobalt">{s.n}</span>
                  <b className="text-[22px] [font-stretch:125%]">{s.title}</b>
                </span>
                <p className="mt-1 text-[16px] text-muted">{s.text}</p>
                {s.lead && <p className="mt-1 text-[14px] font-bold">Led by {s.lead}</p>}
              </li>
            ))}
          </ol>
          <Link href="/studio" className="mt-6 inline-block font-bold underline">
            Meet the studio
          </Link>
        </div>

        <figure className="m-0 md:col-span-7">
          <div className="os-stage relative aspect-[5/4] overflow-hidden border-2 border-ink bg-white [container-type:inline-size]">
            {/* Brand */}
            <div className="os-brand absolute top-[8%] left-[6%] flex w-[50%] flex-col gap-[3cqw]">
              <div className="flex items-center gap-[2.4cqw]">
                <span className="grid aspect-square w-[14cqw] place-items-center rounded-[3cqw] bg-cobalt text-[8cqw] leading-none font-black text-white [font-stretch:125%]">
                  A
                </span>
                <span className="text-[5.4cqw] leading-none font-extrabold [font-stretch:125%]">
                  Ada&apos;s
                  <br />
                  Bakery
                </span>
              </div>
              <div className="flex h-[9cqw] items-end gap-[1.2cqw]">
                {["bg-cobalt", "bg-sun", "bg-ink", "bg-sign-red", "bg-concrete"].map((c) => (
                  <span key={c} className={`os-swatch h-full flex-1 ${c}`} />
                ))}
              </div>
              <span className="text-[2.4cqw] font-bold tracking-wide uppercase">Mark · colour · type</span>
            </div>

            {/* Website */}
            <div className="os-phone absolute top-[7%] right-[7%] w-[29%] rounded-[4cqw] bg-ink p-[1.2cqw] shadow-[1.4cqw_1.4cqw_0_var(--color-sun)]">
              <div className="os-screen flex aspect-[9/17] flex-col gap-[1.6cqw] overflow-hidden rounded-[3cqw] bg-white p-[2cqw]">
                <span className="flex items-center gap-[1.2cqw]">
                  <span className="grid aspect-square w-[4.4cqw] place-items-center rounded-[1cqw] bg-cobalt text-[2.6cqw] font-black text-white">
                    A
                  </span>
                  <span className="text-[2.2cqw] font-extrabold">Ada&apos;s Bakery</span>
                </span>
                <span className="flex flex-1 items-end rounded-[1.6cqw] bg-cobalt p-[1.6cqw] text-[3cqw] leading-[1.05] font-extrabold text-white [font-stretch:125%]">
                  Fresh at 7am
                </span>
                <span className="h-[1.2cqw] w-[80%] rounded bg-concrete" />
                <span className="h-[1.2cqw] w-[60%] rounded bg-concrete" />
                <span className="rounded-full bg-[#1fa855] py-[1.4cqw] text-center text-[2cqw] font-bold text-white">
                  Order on WhatsApp
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="absolute bottom-[7%] left-[6%] flex w-[58%] items-end">
              {[
                { bg: "bg-sun", text: "New: plantain bread", rot: "-rotate-6" },
                { bg: "bg-cobalt text-white", text: "Open 7am–7pm", rot: "rotate-3" },
                { bg: "bg-ink text-white", text: "Order in 2 taps", rot: "-rotate-2" },
              ].map((p, i) => (
                <span
                  key={p.text}
                  className={`os-post -mr-[3cqw] flex aspect-square w-[19cqw] flex-col justify-between border-[0.4cqw] border-white p-[1.6cqw] shadow-[0.8cqw_0.8cqw_0_rgb(0_0_0/0.15)] ${p.bg} ${p.rot}`}
                  style={{ zIndex: 3 - i }}
                >
                  <span className="grid aspect-square w-[4cqw] place-items-center rounded-[0.8cqw] bg-white text-[2.4cqw] font-black text-cobalt">
                    A
                  </span>
                  <span className="text-[2.4cqw] leading-[1.1] font-extrabold">{p.text}</span>
                </span>
              ))}
            </div>

            <span className="os-caption absolute right-[7%] bottom-[7%] max-w-[26%] text-right text-[2.2cqw] font-bold">
              Same mark, colours and type, everywhere a customer looks.
            </span>
          </div>
          {/* <figcaption className="mt-3 text-[14px] text-muted">
            Illustration. Ada&apos;s Bakery is a made-up business, not a client.
          </figcaption> */}
        </figure>
      </div>
    </section>
  );
}
