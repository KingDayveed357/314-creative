"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 items-center gap-2 border-2 border-ink px-4 text-[15px] font-bold"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 z-40 mt-3 border-y-2 border-ink bg-daylight px-5 pb-6"
        >
          <ul className="divide-y divide-ink/15">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="type-display block py-4 text-3xl">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/contact" onClick={close} className="mt-4 block bg-ink py-4 text-center font-bold text-white">
            Start a project
          </Link>
        </nav>
      )}
    </div>
  );
}
