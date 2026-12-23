import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell py-28 md:py-40">
      <h1 className="title-xl">Page not found</h1>
      <p className="mt-6 text-lg text-muted">This page may have moved.</p>
      <Link href="/" className="mt-6 inline-block text-lg text-copper underline underline-offset-4">Go to the homepage</Link>
    </div>
  );
}
