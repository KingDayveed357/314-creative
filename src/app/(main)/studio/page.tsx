import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/PageInProgress";

export const metadata: Metadata = { title: "Studio", robots: { index: false } };

export default function Page() {
  return <PageInProgress title="Studio" canvasBoard="Studio and Creative Collective" />;
}
