import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/PageInProgress";

export const metadata: Metadata = { title: "Services", robots: { index: false } };

export default function Page() {
  return <PageInProgress title="Services" canvasBoard="Services and Daylight Audit" />;
}
