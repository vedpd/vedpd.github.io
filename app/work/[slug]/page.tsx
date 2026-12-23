import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Copy } from "@/components/copy";
import { plain } from "@/content/draft";
import { caseStudies } from "@/content/work";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: plain(study.title),
    description: plain(study.summary),
    alternates: { canonical: `/work/${slug}/` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = caseStudies.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const sections = [
    { title: "The problem", body: study.problem },
    { title: "The decision", body: study.decision },
    { title: "The delivery", body: study.delivery },
    { title: "The result", body: study.result },
  ];

  return (
    <article className="shell pt-14 pb-24 md:pt-24 md:pb-32">
      <h1 className="title-xl max-w-4xl"><Copy>{study.title}</Copy></h1>
      <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-muted md:text-xl"><Copy>{study.summary}</Copy></p>

      <dl className="mt-12 grid gap-6 border-y border-rule py-7 sm:grid-cols-2 lg:grid-cols-4">
        {study.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="mt-1 leading-snug"><Copy>{fact.value}</Copy></dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 space-y-14 md:mt-20 md:space-y-20">
        {sections.map((section) => (
          <section key={section.title} className="grid gap-4 md:grid-cols-12 md:gap-8">
            <h2 className="title-md md:col-span-3">{section.title}</h2>
            <div className="prose md:col-span-9">
              {section.body.map((paragraph, i) => <p key={i}><Copy>{paragraph}</Copy></p>)}
            </div>
          </section>
        ))}
      </div>

      <nav aria-label="Next case study" className="mt-20 border-t border-ink pt-7 md:mt-28">
        <p className="text-muted">Next case study</p>
        <Link href={`/work/${next.slug}/`} className="title-md mt-2 inline-block font-serif decoration-copper decoration-1 underline-offset-4 hover:underline">
          <Copy>{next.title}</Copy>
        </Link>
      </nav>
    </article>
  );
}
