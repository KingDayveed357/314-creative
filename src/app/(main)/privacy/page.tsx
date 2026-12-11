import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/PageInProgress";

export const metadata: Metadata = { title: "Privacy", robots: { index: false } };

export default function Page() {
  return <PageInProgress title="Privacy" canvasBoard="not designed yet" />;
}
