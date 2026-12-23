import Link from "next/link";
import { profile } from "@/content/profile";

export function Header() {
  return (
    <header className="border-b border-rule">
      <div className="shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 py-5">
        <Link href="/" className="font-serif text-lg font-medium">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="flex gap-6 text-[0.9375rem]">
          <Link href="/#work" className="nav-link">Work</Link>
          <Link href="/about/" className="nav-link">About</Link>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>
      </div>
    </header>
  );
}
