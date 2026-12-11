import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/PageInProgress";

export const metadata: Metadata = { title: "Contact", robots: { index: false } };

export default function Page() {
  return <PageInProgress title="Contact" canvasBoard="Contact" />;
}
