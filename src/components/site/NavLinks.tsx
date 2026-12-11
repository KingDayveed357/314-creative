"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/config/site";

/** Desktop nav links. Marks the current section with a cobalt underline and aria-current. */
export function NavLinks() {
  const pathname = usePathname();
  return (
    <>
      {site.nav.map((item) => {
        const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            className={current ? "border-b-[3px] border-cobalt font-bold" : "hover:underline"}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
