import Link from "next/link";
import { site } from "@/config/site";
import { Wordmark } from "@/components/paint/Paint";
import { MobileMenu } from "./MobileMenu";

export function SiteHeader() {
  return (
    <>
      <Link
        href="/founding-partners"
        className="block bg-hibiscus px-5 py-2.5 text-center text-[15px] text-white"
      >
        Founding Partners, by 314 Creative: applications open for four Port Harcourt businesses.{" "}
        <span className="underline">See the programme</span>
      </Link>
      <header className="wrap flex items-center justify-between gap-5 py-4 md:py-5">
        <Link href="/" className="block w-[96px] md:w-[150px]">
          <Wordmark className="w-full" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 text-base md:flex">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:underline">
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="bg-ink px-5 py-3 font-bold text-white hover:bg-cobalt">
            Start a project
          </Link>
        </nav>
        <MobileMenu />
      </header>
    </>
  );
}
