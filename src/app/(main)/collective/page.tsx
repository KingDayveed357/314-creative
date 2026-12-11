import type { Metadata } from "next";
import { PageInProgress } from "@/components/site/PageInProgress";

export const metadata: Metadata = { title: "Creative collective", robots: { index: false } };

export default function Page() {
  return <PageInProgress title="Creative collective" canvasBoard="Studio and Creative Collective" />;
}
