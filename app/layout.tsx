import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { countDrafts } from "@/content/draft";
import * as profileContent from "@/content/profile";
import * as workContent from "@/content/work";
import "./globals.css";

const newsreader = localFont({
  src: "./fonts/newsreader-latin.woff2",
  weight: "200 800",
  variable: "--font-newsreader",
});
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

const { profile } = profileContent;
const drafts = countDrafts([{ ...profileContent }, { ...workContent }]);

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name}, AI and data science leader`, template: `%s | ${profile.name}` },
  description: profile.description,
  openGraph: { type: "website", siteName: profile.name, images: ["/og.png"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${newsreader.variable} ${inter.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-ivory focus:p-3">
          Skip to content
        </a>
        {drafts > 0 && (
          <aside aria-label="Draft status" className="bg-copper px-5 py-2 text-center text-sm text-white">
            Draft preview: {drafts} items to fill in or approve before this can go live.
          </aside>
        )}
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
