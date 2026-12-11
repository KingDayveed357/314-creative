import { RevealObserver } from "@/components/motion/RevealObserver";
import { PaintDefs } from "@/components/paint/Paint";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";

/** Layout for the 314 Creative site. The Founding Partners campaign has its own layout. */
export default function MainLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <PaintDefs />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <div className="relative">
        <SiteHeader />
      </div>
      <main id="main">{children}</main>
      <SiteFooter />
      <RevealObserver />
    </>
  );
}
