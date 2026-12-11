"use client";

import { useEffect, useRef, useState } from "react";

const touchpoints = ["Signboard", "WhatsApp", "Instagram", "Google", "Website"];

// How each touchpoint looks when it has drifted.
const drift = [
  { bg: "#f1c3c0", rotate: -2, radius: 0, border: "none" },
  { bg: "#b8dcc2", rotate: 0, radius: 24, border: "none" },
  { bg: "transparent", rotate: 0, radius: 0, border: "2px dashed #888" },
  { bg: "#f6e08a", rotate: 1.5, radius: 0, border: "none" },
  { bg: "#cbbde4", rotate: 0, radius: 0, border: "none" },
];

/**
 * Original asset: two rows, "drift" and "one system". When the diagram scrolls into view the
 * one-system row straightens tile by tile (60 ms stagger). With reduced motion the global
 * stylesheet shortens the transition to 1 ms, so it simply appears.
 * Later, each tile becomes a real photograph from an audit.
 */
export function DriftDiagram() {
  const ref = useRef<HTMLDivElement>(null);
  const [aligned, setAligned] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAligned(true);
          io.disconnect();
        }
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="mt-12 md:mt-14">
      <div
        role="table"
        aria-label="Five customer touchpoints: drifted apart, then aligned as one system"
        className="grid grid-cols-[84px_repeat(5,minmax(0,1fr))] items-center gap-2 text-[13px] md:grid-cols-[120px_repeat(5,minmax(0,1fr))] md:gap-4 md:text-[15px]"
      >
        <div role="row" className="contents">
          <span role="columnheader" />
          {touchpoints.map((t) => (
            <b role="columnheader" key={t} className="truncate">
              {t}
            </b>
          ))}
        </div>
        <div role="row" className="contents">
          <span role="rowheader" className="font-bold">Drift</span>
          {drift.map((d, i) => (
            <div
              role="cell"
              aria-label={`${touchpoints[i]}: its own look`}
              key={i}
              className="h-14 md:h-24"
              style={{ background: d.bg, border: d.border, borderRadius: d.radius, transform: `rotate(${d.rotate}deg)` }}
            />
          ))}
        </div>
        <div role="row" className="contents">
          <span role="rowheader" className="font-bold">One system</span>
          {drift.map((d, i) => (
            <div
              role="cell"
              aria-label={`${touchpoints[i]}: matches the brand`}
              key={i}
              className="h-14 md:h-24"
              style={{
                background: aligned ? (i % 2 ? "var(--color-ink)" : "var(--color-cobalt)") : d.bg,
                border: aligned ? "0" : d.border,
                borderRadius: aligned ? 0 : d.radius,
                transform: aligned ? "none" : `rotate(${d.rotate}deg)`,
                transition: `all 600ms var(--ease-out-paint) ${i * 60}ms`,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
