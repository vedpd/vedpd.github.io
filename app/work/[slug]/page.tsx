import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Copy } from "@/components/copy";
import { Explorer } from "@/components/explorer";
import { plain, type Text } from "@/content/draft";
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
  return (
    <article className="pb-24 md:pb-32">
      <div className="shell pt-14 md:pt-24">
        <p className="mb-4 text-lg text-cyan"><Copy>{study.project}</Copy></p>
        <h1 className="title-xl max-w-4xl"><Copy>{study.title}</Copy></h1>
        <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-quiet md:text-xl"><Copy>{study.summary}</Copy></p>

        <dl className="mt-12 grid gap-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-3">
          {study.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-sm text-quiet">{fact.label}</dt>
              <dd className="mt-1 leading-snug"><Copy>{fact.value}</Copy></dd>
            </div>
          ))}
        </dl>

        <Section title="The problem" body={study.problem} />
        <Section title="The decision" body={study.decision} />
        {study.delivery && <Section title="The delivery" body={study.delivery} />}
      </div>

      {study.steps && (
        <div className="mt-16 md:mt-20">
          <Explorer
            id="how-it-works"
            title="How it works"
            intro="Choose a step to see what it does."
            steps={study.steps.map(({ name, text }) => ({ name, details: [{ term: name, text }] }))}
          />
        </div>
      )}

      <div className="shell">
        <Section title="The result" body={study.result} />

        <nav aria-label="Next case study" className="mt-20 border-t border-line-strong pt-7 md:mt-28">
          <p className="text-quiet">Next case study</p>
          <Link href={`/work/${next.slug}/`} className="title-md mt-2 inline-block decoration-cyan decoration-1 underline-offset-[5px] hover:underline">
            <Copy>{next.title}</Copy>
          </Link>
        </nav>
      </div>
    </article>
  );
}

function Section({ title, body }: { title: string; body: Text[] }) {
  return (
    <section className="mt-14 grid gap-4 md:mt-20 md:grid-cols-12 md:gap-8">
      <h2 className="title-md md:col-span-3">{title}</h2>
      <div className="prose md:col-span-9">
        {body.map((paragraph, i) => <p key={i}><Copy>{paragraph}</Copy></p>)}
      </div>
    </section>
  );
}
