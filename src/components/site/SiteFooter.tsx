import Link from "next/link";
import { site } from "@/config/site";
import { FooterSignature } from "./FooterSignature";

const columns = [
  {
    title: "Studio",
    links: [...site.nav, { href: "/contact", label: "Contact" }],
  },
  {
    title: "Join in",
    links: [
      { href: "/founding-partners", label: "Founding partners" },
      { href: "/collective", label: "Creative collective" },
      { href: "/services#audit", label: "Daylight Audit" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-ink text-white">
      <div className="wrap grid gap-10 pt-14 pb-10 md:grid-cols-12 md:gap-8 md:pt-20 md:pb-14">
        <div className="md:col-span-6">
          <p className="type-display max-w-[14em] text-[26px] md:text-[34px]">
            Brand, website and content, as one system.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block bg-sun px-5 py-3.5 font-bold text-ink transition-colors hover:bg-white"
          >
            Start a project
          </Link>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="text-[16px] md:col-span-3">
            <p className="mb-3 text-[13px] font-bold tracking-wide text-white/60 uppercase">{c.title}</p>
            <ul className="grid gap-2">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-sun hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <FooterSignature />

      <div className="wrap flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/15 py-5 text-[14px] text-white/70">
        <p>
          © {site.name}. Made in {site.location}, working anywhere.
        </p>
        <Link href="/privacy" className="hover:text-white hover:underline">
          Privacy
        </Link>
      </div>
    </footer>
  );
}
