import type { Metadata } from "next";
import Link from "next/link";
import { Copy } from "@/components/copy";
import { impact, principles, profile } from "@/content/profile";
import { caseStudies } from "@/content/work";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="shell fade-in grid gap-10 pt-14 pb-20 md:grid-cols-12 md:gap-8 md:pt-24 md:pb-28">
        <div className="md:col-span-8">
          <h1 className="title-xl"><Copy>{profile.headline}</Copy></h1>
          <p className="mt-8 max-w-[56ch] text-lg leading-relaxed text-muted md:text-xl">
            <Copy>{profile.intro}</Copy>
          </p>
        </div>
        <figure className="max-w-60 md:col-span-4 md:max-w-none md:pl-8">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: sizes are prebuilt */}
          <img
            src="/ved-480.webp"
            srcSet="/ved-480.webp 480w, /ved-960.webp 960w"
            sizes="(min-width: 768px) 340px, 240px"
            width={480}
            height={600}
            alt={profile.name}
            fetchPriority="high"
            className="w-full"
          />
          <figcaption className="mt-3 text-sm leading-relaxed text-muted">
            <Copy>{profile.currentRole}</Copy>
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="impact-title" className="shell pb-20 md:pb-28">
        <h2 id="impact-title" className="title-lg">Impact</h2>
        <ul className="mt-8 border-t border-ink">
          {impact.map((item, i) => (
            <li key={i} className="grid gap-x-8 gap-y-2 border-b border-rule py-6 md:grid-cols-12 md:items-baseline">
              <p className="font-serif text-5xl text-navy tabular-nums md:col-span-3"><Copy>{item.figure}</Copy></p>
              <p className="text-lg leading-snug md:col-span-5"><Copy>{item.statement}</Copy></p>
              <p className="text-muted md:col-span-4"><Copy>{item.context}</Copy></p>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" aria-labelledby="work-title" className="shell scroll-mt-8 pb-20 md:pb-28">
        <h2 id="work-title" className="title-lg">Selected work</h2>
        <ul className="mt-8 border-t border-ink">
          {caseStudies.map((study) => (
            <li key={study.slug} className="border-b border-rule">
              <Link href={`/work/${study.slug}/`} className="group grid gap-x-8 gap-y-3 py-8 md:grid-cols-12 md:items-baseline">
                <p className="text-muted md:col-span-3"><Copy>{study.sector}</Copy></p>
                <div className="md:col-span-9">
                  <h3 className="title-md decoration-copper decoration-1 underline-offset-4 group-hover:underline md:text-3xl">
                    <Copy>{study.title}</Copy>
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-muted"><Copy>{study.summary}</Copy></p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="approach-title" className="shell grid gap-8 pb-24 md:grid-cols-12 md:pb-32">
        <h2 id="approach-title" className="title-lg md:col-span-3">How I lead</h2>
        <div className="space-y-10 md:col-span-9">
          {principles.map((item, i) => (
            <div key={i}>
              <h3 className="title-md"><Copy>{item.title}</Copy></h3>
              <p className="mt-2 max-w-[60ch] text-lg leading-relaxed text-muted"><Copy>{item.body}</Copy></p>
            </div>
          ))}
          <Link href="/about/" className="inline-block text-lg text-copper underline underline-offset-4">
            Read my career story
          </Link>
        </div>
      </section>
    </>
  );
}
