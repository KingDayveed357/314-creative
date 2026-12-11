"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SELECTOR = "[data-reveal]:not([data-in]), [data-stagger] > :not([data-in])";

/**
 * Sets `data-in` on every [data-reveal] element, and every child of a [data-stagger] element,
 * as it scrolls into view. The CSS in globals.css does the animation (and staggers children).
 * Rendered once in the main layout; rescans on every navigation.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    document.querySelectorAll(SELECTOR).forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
