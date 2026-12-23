"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";

const sections = [
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "training", label: "Training" },
];

export function Header() {
  const path = usePathname();
  // Previews are homepages too, so their links stay on the same page.
  const home = path === "/" || path.startsWith("/preview/") ? "" : "/";
  return (
    <header className="border-b border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 py-3">
        <Link href="/" className="py-2.5 text-[1.0625rem] font-semibold">{profile.name}</Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-5 sm:gap-x-6">
          {sections.map(({ id, label }) => (
            <a key={id} href={`${home}#${id}`} className="nav-link">{label}</a>
          ))}
          <Link href="/about/" className="nav-link">About</Link>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </div>
    </header>
  );
}
