import Link from "next/link";
import { site } from "@/config/site";

const links = [
  ...site.nav,
  { href: "/contact", label: "Contact" },
  { href: "/collective", label: "Creative collective" },
  { href: "/founding-partners", label: "Founding partners" },
  { href: "/privacy", label: "Privacy" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink py-10 text-[15px] text-white">
      <div className="wrap flex flex-wrap justify-between gap-6">
        <p>
          {site.name}, {site.location}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
