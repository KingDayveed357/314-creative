/**
 * Hero asset, stand-in. The approved plan is a pre-rendered 6–8 s loop of a real hand-painted
 * signboard turning in daylight, with this still as its poster image on phones, data saver and
 * reduced motion. Until the board is painted and filmed, this drawing is the poster.
 */
export function HeroSignboard() {
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 520 470"
        className="w-full"
        role="img"
        aria-label="A painted signboard reading 314 Creative, mounted on a wall in sunlight"
      >
        <rect width="520" height="470" fill="var(--color-concrete)" />
        <polygon points="0,470 520,470 520,330 0,410" fill="var(--color-concrete-deep)" />
        <rect x="74" y="58" width="12" height="70" fill="#555" />
        <rect x="420" y="58" width="12" height="70" fill="#555" />
        <polygon points="62,120 448,104 466,112 80,128" fill="#1a2fa3" />
        <polygon points="448,104 466,112 466,330 448,336" fill="var(--color-cobalt-deep)" />
        <polygon points="62,120 448,104 448,336 62,352" fill="var(--color-cobalt)" />
        <g
          filter="url(#paint)"
          style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }}
          transform="rotate(-2.4 255 230)"
        >
          <text x="96" y="248" fontSize="120" fill="var(--color-sun)">314</text>
          <text x="90" y="242" fontSize="120" fill="#fff">314</text>
          <text x="98" y="302" fontSize="38" fill="#fff" style={{ fontStretch: "100%" }}>Creative</text>
        </g>
        <polygon points="62,352 448,336 520,400 120,430" fill="#000" opacity=".12" />
      </svg>
    </figure>
  );
}
