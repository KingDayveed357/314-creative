import Link from "next/link";

/** Development placeholder for pages designed on the canvas but not built yet. Not for launch. */
export function PageInProgress({ title, canvasBoard }: { title: string; canvasBoard: string }) {
  return (
    <section className="wrap py-20 md:py-28">
      <h1 className="type-display text-[44px] md:text-[80px]">{title}</h1>
      <p className="mt-6 max-w-[34em] text-muted">
        This page is designed (canvas board: {canvasBoard}) and is next in the build. It must be
        finished before launch.
      </p>
      <Link href="/" className="mt-8 inline-block font-bold underline">
        Back to the homepage
      </Link>
    </section>
  );
}
