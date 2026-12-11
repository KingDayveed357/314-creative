/** Shown for a moment while a case study streams in, so navigation responds straight away. */
export default function Loading() {
  return (
    <div className="wrap animate-pulse py-16" aria-busy="true" aria-label="Loading case study">
      <div className="h-4 w-24 bg-concrete" />
      <div className="mt-10 h-16 w-3/4 bg-concrete md:h-24" />
      <div className="mt-12 aspect-[21/9] w-full bg-concrete" />
    </div>
  );
}
