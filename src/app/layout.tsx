import type { Metadata } from "next";
import { Archivo, Atkinson_Hyperlegible, Big_Shoulders } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

// Main identity: Archivo, normal and expanded widths
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

// Campaign only: signage lettering and a highly legible text face
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: ["800", "900"],
  display: "swap",
});

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: brand, website and content as one system`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  openGraph: { siteName: site.name, locale: "en_NG", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${bigShoulders.variable} ${atkinson.variable} antialiased`}
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
