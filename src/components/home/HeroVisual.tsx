"use client";

import type React from "react";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HeroSignboard } from "./HeroSignboard";

const HeroSign3D = dynamic(() => import("./HeroSign3D"), { ssr: false });

/** True only where the 3D scene is worth its cost: large screen, motion allowed, WebGL, no data saver. */
function canRun3D() {
  if (!matchMedia("(min-width: 900px)").matches) return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (conn?.saveData) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
}

const noop = () => () => {};

/**
 * Hero visual. Everyone gets the SVG poster first (fast, and what phones, data saver and reduced
 * motion keep). Capable desktops then load the 3D daylight test and fade it in over the poster.
 */
export function HeroVisual() {
  const capable = useSyncExternalStore(noop, canRun3D, () => false);
  const [ready, setReady] = useState(false);
  const [time, setTime] = useState("07:00");
  const [onScreen, setOnScreen] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  // Stop rendering the 3D scene while the hero is scrolled out of view.
  useEffect(() => {
    const el = box.current;
    if (!el || !capable) return;
    const io = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, [capable]);

  return (
    <div ref={box} className="hero-after relative" style={{ "--delay": "700ms" } as React.CSSProperties}>
      <HeroSignboard />
      {capable && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        >
          <HeroSign3D active={onScreen} onReady={() => setReady(true)} onTime={setTime} />
          <p className="absolute bottom-3 left-3 flex items-center gap-2 bg-white/90 px-2.5 py-1 text-[13px] font-bold">
            <span className="inline-block size-2 rounded-full bg-sun" aria-hidden="true" />
            Daylight test <span className="tabular-nums">{time}</span>
          </p>
        </div>
      )}
    </div>
  );
}
