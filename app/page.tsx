import type { Metadata } from "next";
import { Home } from "@/components/home/home";
import { homepage } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <Home design={homepage} />;
}
