import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { caseStudies } from "@/content/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about/", ...caseStudies.map((s) => `/work/${s.slug}/`)].map((path) => ({
    url: `${profile.siteUrl}${path}`,
  }));
}
