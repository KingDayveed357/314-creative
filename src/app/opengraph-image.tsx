import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

// The preview shown when any page of the main site is shared (WhatsApp, LinkedIn, X, Slack).
// Pages with their own opengraph-image file, such as /founding-partners, override it.

export const alt = "314 Creative: work that holds up in daylight. Brand, websites and content as one system. Port Harcourt.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "src/assets/og");
const expanded = await readFile(join(fontDir, "Archivo-ExpandedExtraBold.ttf"));
const bold = await readFile(join(fontDir, "Archivo-Bold.ttf"));

const ink = "#000000";
const cobalt = "#2340d9";
const signRed = "#e1251b";
const sun = "#ffc629";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff" }}>
        <div style={{ display: "flex", flex: 1, flexDirection: "column", padding: "56px 72px 0" }}>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12 }}>
            <span style={{ fontFamily: "Expanded", fontSize: 54, lineHeight: 1, color: ink }}>314</span>
            <span style={{ fontFamily: "Archivo", fontSize: 22, lineHeight: 1.6, color: ink }}>Creative</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 70,
              fontFamily: "Expanded",
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: -1,
              color: ink,
              textShadow: `5px 5px 0 ${signRed}`,
            }}
          >
            <span>Work that holds up</span>
            <span>in daylight.</span>
          </div>
        </div>
        <div style={{ display: "flex", height: 132, background: cobalt, alignItems: "center", padding: "0 72px" }}>
          <div style={{ display: "flex", width: 22, height: 22, background: sun, marginRight: 22 }} />
          <span style={{ fontFamily: "Archivo", fontSize: 32, color: "#ffffff", flex: 1 }}>
            Brand, websites and content, as one system
          </span>
          <span style={{ fontFamily: "Archivo", fontSize: 26, color: "#ffffff", opacity: 0.85 }}>{site.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Expanded", data: expanded, weight: 800, style: "normal" },
        { name: "Archivo", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
