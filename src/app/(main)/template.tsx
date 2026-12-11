/**
 * Re-mounted on every navigation inside the main site, so each page opens with the shutter:
 * a cobalt roller shutter lifting, the way Port Harcourt shops open in the morning.
 * Pure CSS (globals.css); hidden under reduced motion.
 */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="shutter" aria-hidden="true" />
      {children}
    </>
  );
}
