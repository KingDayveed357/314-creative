/**
 * The painted layer of Painted Daylight.
 *
 * STAND-IN: these marks roughen Archivo with an SVG filter. The real lettering will be
 * hand-painted by a commissioned Port Harcourt sign painter (SIGN_PAINTER_BRIEF.md) and
 * these components will then render the digitised originals instead. Keep every use of the
 * painted layer going through this file so that swap is one change.
 *
 * Rule: at most one painted element per screen.
 */

type Tone = "onLight" | "onCobalt" | "onDark";

const tones: Record<Tone, { fill: string; shade: string }> = {
  onLight: { fill: "var(--color-ink)", shade: "var(--color-sign-red)" },
  onCobalt: { fill: "#fff", shade: "var(--color-sun)" },
  onDark: { fill: "#fff", shade: "var(--color-sign-red)" },
};

/** Render once per layout. Holds the filter every painted element uses. */
export function PaintDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        <filter id="paint" x="-6%" y="-20%" width="112%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.09" numOctaves={2} seed={5} />
          <feDisplacementMap in="SourceGraphic" scale={5} xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
    </svg>
  );
}

/** Painted word or phrase with a signwriter's drop shade. */
export function PaintedText({
  text,
  tone = "onLight",
  className,
  label,
  size = 80,
}: {
  text: string;
  tone?: Tone;
  className?: string;
  /** Accessible name. Defaults to the text. Pass "" for decoration. */
  label?: string;
  size?: number;
}) {
  const { fill, shade } = tones[tone];
  // Expanded black Archivo is roughly 0.74em per character.
  const width = Math.ceil(text.length * size * 0.74) + 16;
  const height = Math.ceil(size * 1.15);
  const decorative = label === "";
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : (label ?? text)}
      aria-hidden={decorative ? true : undefined}
    >
      <g
        filter="url(#paint)"
        style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }}
        fontSize={size}
      >
        <text x={8} y={size * 0.92 + 4} fill={shade}>
          {text}
        </text>
        <text x={4} y={size * 0.92} fill={fill}>
          {text}
        </text>
      </g>
    </svg>
  );
}

/** Large painted step numeral. Decorative: the list itself carries the number. */
export function PaintedNumeral({ n, className }: { n: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g filter="url(#paint)" style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }} fontSize={96}>
        <text x={10} y={86} fill="var(--color-sign-red)">
          {n}
        </text>
        <text x={5} y={81} fill="var(--color-ink)">
          {n}
        </text>
      </g>
    </svg>
  );
}

/** Painted underline. Decorative. */
export function PaintedStroke({
  color = "var(--color-sign-red)",
  className,
}: {
  color?: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 400 40" className={className} aria-hidden="true">
      <path
        d="M8 24 C 120 10, 240 34, 390 16"
        stroke={color}
        strokeWidth={11}
        fill="none"
        strokeLinecap="round"
        filter="url(#paint)"
        className="paint-stroke"
        pathLength={1}
      />
    </svg>
  );
}

/** The 314 Creative wordmark (stand-in until the painted original exists). */
export function Wordmark({ className, tone = "onLight" }: { className?: string; tone?: Tone }) {
  const { fill, shade } = tones[tone];
  return (
    <svg viewBox="0 0 420 110" className={className} role="img" aria-label="314 Creative">
      <g filter="url(#paint)" style={{ fontFamily: "var(--font-archivo)", fontWeight: 900, fontStretch: "125%" }}>
        <text x={8} y={84} fontSize={92} fill={shade}>
          314
        </text>
        <text x={3} y={79} fontSize={92} fill={fill}>
          314
        </text>
        <text x={232} y={79} fontSize={36} fill={fill} style={{ fontStretch: "100%" }}>
          Creative
        </text>
      </g>
    </svg>
  );
}

/** A painted price-tag sticker, the kind signwriters add to a shop window. Decorative. */
export function PaintedTag({ text, className }: { text: string; className?: string }) {
  const width = Math.ceil(text.length * 11) + 40;
  return (
    <svg viewBox={`0 0 ${width} 60`} className={className} aria-hidden="true">
      <g filter="url(#paint)">
        <rect x={4} y={8} width={width - 10} height={44} rx={4} fill="var(--color-sun)" />
        <text
          x={18}
          y={38}
          fontSize={20}
          fontWeight={800}
          fill="var(--color-ink)"
          style={{ fontFamily: "var(--font-archivo)" }}
        >
          {text}
        </text>
      </g>
    </svg>
  );
}
