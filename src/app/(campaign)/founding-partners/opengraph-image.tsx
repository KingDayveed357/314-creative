import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { foundingPartners } from "@/config/site";

// The WhatsApp/Instagram preview for the campaign. Campaign look (hibiscus, sun, sign lettering),
// endorsed by 314 Creative. Deliberately no shopfront illustration: the Ibi's Kitchen sample on the
// page is fictional and must not read as a real client in a shared preview.

export const alt = "Founding Partners, by 314 Creative: four Port Harcourt businesses get a new brand, website and content, free.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/og");
const sign = await readFile(join(fontDir, "BigShoulders-Black.ttf"));
const readable = await readFile(join(fontDir, "AtkinsonHyperlegible-Bold.ttf"));

const hibiscus = "#c8174f";
const sun = "#ffb627";
const plum = "#2a0f1c";

/** Scalloped awning edge, as on the page's hero. */
function Awning() {
  const w = 1200;
  const scallop = 60;
  let d = `M0 0 H${w} V34`;
  for (let x = w; x > 0; x -= scallop) d += ` q-${scallop / 2} 26 -${scallop} 0`;
  d += " Z";
  return (
    <svg width={w} height={64} viewBox={`0 0 ${w} 64`}>
      <defs>
        <pattern id="s" width="60" height="64" patternUnits="userSpaceOnUse">
          <rect width="30" height="64" fill={sun} />
          <rect x="30" width="30" height="64" fill="#ffffff" />
        </pattern>
      </defs>
      <path d={d} fill="url(#s)" />
    </svg>
  );
}

export default function Image() {
  const closing = foundingPartners.closingDate;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: hibiscus }}>
        <Awning />
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center", padding: "0 72px 12px" }}>
          <span style={{ fontFamily: "Readable", fontSize: 28, color: sun, letterSpacing: 1 }}>
            FOUNDING PARTNERS · PORT HARCOURT
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 14,
              fontFamily: "Sign",
              fontSize: 100,
              lineHeight: 0.95,
              color: "#ffffff",
              textTransform: "uppercase",
            }}
          >
            <span>Four businesses get</span>
            <span>a new brand, website</span>
            <span>
              and content.&nbsp;<span style={{ color: sun }}>Free.</span>
            </span>
          </div>
        </div>
        <div style={{ display: "flex", height: 96, background: plum, alignItems: "center", padding: "0 72px" }}>
          <span style={{ fontFamily: "Readable", fontSize: 28, color: "#ffffff", flex: 1 }}>By 314 Creative</span>
          <span style={{ fontFamily: "Readable", fontSize: 28, color: sun }}>
            {closing ? `Applications close ${closing}` : "Applications open"}
          </span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Sign", data: sign, weight: 900, style: "normal" },
        { name: "Readable", data: readable, weight: 700, style: "normal" },
      ],
    },
  );
}
