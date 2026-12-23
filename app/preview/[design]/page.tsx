import type { Metadata } from "next";
import { Home } from "@/components/home/home";
import { designs, type Design } from "@/content/site";

// Unlisted: not linked, not in the sitemap, and marked noindex.
export const metadata: Metadata = { title: "Design preview", robots: { index: false, follow: false } };
export const dynamicParams = false;
export const generateStaticParams = () => designs.map((design) => ({ design }));

export default async function Preview({ params }: { params: Promise<{ design: Design }> }) {
  return <Home design={(await params).design} />;
}
