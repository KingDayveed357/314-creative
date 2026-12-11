"use client";

import { useEffect, useRef } from "react";

/**
 * The sign-off at the very end of every page: "314 Creative" painted edge to edge, like the
 * fascia over a shop. Two small motions, both from the brand's own ideas:
 *  - The brush: when it scrolls into view, the lettering is painted on left to right
 *    (data-reveal="brush", handled by RevealObserver), then its sun-yellow shade arrives.
 *  - Daylight: on devices with a mouse, the shade shifts gently opposite the cursor, as a
 *    shadow does when the light moves.
 * Off under reduced motion. Decorative: the footer already names the studio in text.
 *
 * STAND-IN lettering (Archivo through the paint filter) until the commissioned sign painter's
 * wordmark exists; then this renders the digitised original.
 */
export function FooterSignature() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const allowed = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = e.clientX / window.innerWidth - 0.5; // -0.5 … 0.5
        const y = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--sx", (-x * 2).toFixed(3));
        el.style.setProperty("--sy", (-y * 2).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={ref} data-reveal="brush" className="footer-signature px-[2vw]" aria-hidden="true">
      <svg viewBox="0 0 1200 226" className="block w-full overflow-visible">
        <defs>
          {/* A gentler version of the paint filter, tuned for lettering this large */}
          <filter id="paint-signature" x="-2%" y="-10%" width="104%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.011 0.028" numOctaves={2} seed={8} />
            <feDisplacementMap in="SourceGraphic" scale={3.2} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
        <g
          filter="url(#paint-signature)"
          style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }}
          fontSize={248}
        >
          <text className="sig-shade" x={4} y={214} textLength={1188} lengthAdjust="spacingAndGlyphs" fill="var(--color-sun)">
            314 Creative
          </text>
          <text x={4} y={214} textLength={1188} lengthAdjust="spacingAndGlyphs" fill="#fff">
            314 Creative
          </text>
        </g>
      </svg>
    </div>
  );
}
