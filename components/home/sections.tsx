import Link from "next/link";
import { Copy } from "@/components/copy";
import { education, impact, principles, timeline } from "@/content/profile";
import { articles, medium, research } from "@/content/research";
import { training } from "@/content/training";
import { caseStudies } from "@/content/work";
import { Cutoff } from "./cutoff";
import { Portrait } from "./portrait";

export function Impact() {
  return (
    <section aria-labelledby="impact-title" className="shell py-16 md:py-24">
      <h2 id="impact-title" className="title-lg">Selected impact</h2>
      <ul className="mt-8 grid gap-x-12 gap-y-10 md:grid-cols-3">
        {impact.map((item, i) => (
          <li key={i} className="border-t border-line-strong pt-5">
            <p className="text-4xl font-medium tracking-[-0.02em] tabular-nums"><Copy>{item.figure}</Copy></p>
            <p className="mt-2 text-lg leading-normal text-quiet"><Copy>{item.statement}</Copy></p>
            <details className="mt-3">
              <summary className="summary">Where this comes from</summary>
              <p className="pb-2 text-quiet"><Copy>{item.context}</Copy></p>
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Direction A: a plain index of case studies. */
export function WorkIndex() {
  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-6 bg-surface py-16 md:py-24">
      <div className="shell">
        <h2 id="work-title" className="title-lg">Selected work</h2>
        <ul className="mt-8">
          {caseStudies.map((study) => (
            <li key={study.slug} className="border-t border-line-strong">
              <Link href={`/work/${study.slug}/`} className="group grid gap-x-12 gap-y-2 py-7 md:grid-cols-12 md:items-baseline">
                <span className="text-quiet md:col-span-2"><Copy>{study.project}</Copy></span>
                <span className="title-md hover-line md:col-span-6"><Copy>{study.title}</Copy></span>
                <span className="text-quiet md:col-span-4"><Copy>{study.summary}</Copy></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Direction C: one lead case with its argument, then the others in a row. */
export function WorkFeature() {
  const [lead, ...others] = caseStudies;
  const argument = [
    { term: "Problem", text: lead.problem[0] },
    { term: "Decision", text: lead.decision[0] },
    { term: "Result", text: lead.result[0] },
  ];
  return (
    <section id="work" aria-labelledby="work-title" className="shell scroll-mt-6 pb-16 md:pb-24">
      <h2 id="work-title" className="title-lg">Selected work</h2>
      <div className="mt-8 border-t border-line-strong">
        <Link href={`/work/${lead.slug}/`} className="group grid gap-x-12 gap-y-8 py-8 md:pb-12 lg:grid-cols-2">
          <div>
            <p className="text-quiet"><Copy>{lead.project}</Copy></p>
            <h3 className="title-lg hover-line mt-3"><Copy>{lead.title}</Copy></h3>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-quiet"><Copy>{lead.summary}</Copy></p>
          </div>
          <dl className="space-y-4">
            {argument.map((a) => (
              <div key={a.term} className="grid gap-x-6 gap-y-1 sm:grid-cols-[6rem_minmax(0,1fr)]">
                <dt className="font-medium text-cyan">{a.term}</dt>
                <dd><Copy>{a.text}</Copy></dd>
              </div>
            ))}
          </dl>
        </Link>
        <ul className="grid gap-x-12 md:grid-cols-3">
          {others.map((study) => (
            <li key={study.slug} className="border-t border-line">
              <Link href={`/work/${study.slug}/`} className="group block py-8">
                <p className="text-quiet"><Copy>{study.project}</Copy></p>
                <h3 className="title-md hover-line mt-3"><Copy>{study.title}</Copy></h3>
                <p className="mt-3 leading-relaxed text-quiet"><Copy>{study.summary}</Copy></p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Lab({ intro }: { intro: string }) {
  return (
    <section id="lab" aria-labelledby="lab-title" className="scroll-mt-6 pt-16 md:pt-24">
      <div className="shell pb-8">
        <h2 id="lab-title" className="title-lg">Decision Lab</h2>
        <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-quiet">{intro}</p>
      </div>
      <Cutoff
        heading="h3"
        title="What does a mistake cost?"
        intro="Synthetic lending data: 100 applicants, of whom 20 would default. A repaid loan earns 1. Raise the cost of a default and the best cutoff moves."
        start={54}
        withCost
      />
    </section>
  );
}

export function Training() {
  return (
    <section id="training" aria-labelledby="training-title" className="shell scroll-mt-6 pt-16 md:pt-24">
      <h2 id="training-title" className="title-lg"><Copy>{training.title}</Copy></h2>
      <p className="mt-3 max-w-[64ch] text-lg leading-relaxed text-quiet"><Copy>{training.intro}</Copy></p>
      {training.groups.map((group, i) => (
        <div key={i} className="mt-10 grid gap-x-8 gap-y-4 border-t border-line-strong pt-6 md:grid-cols-12">
          <h3 className="title-sm md:col-span-4"><Copy>{group.audience}</Copy></h3>
          <ul className="grid gap-x-8 gap-y-7 sm:grid-cols-2 md:col-span-8">
            {group.topics.map((topic, j) => (
              <li key={j}>
                <h4 className="text-lg font-medium"><Copy>{topic.name}</Copy></h4>
                <p className="mt-1 leading-relaxed text-quiet"><Copy>{topic.covers}</Copy></p>
                {topic.sample && (
                  <a href={topic.sample.href} className="link mt-1 inline-block py-2">{topic.sample.label}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="shell scroll-mt-6 grid gap-8 py-16 md:grid-cols-12 md:py-24">
      <h2 id="research-title" className="title-lg md:col-span-4">Research and thinking</h2>
      <div className="md:col-span-8">
        <ul>
          {research.map((paper, i) => (
            <li key={i} className="grid gap-x-8 gap-y-2 border-t border-line-strong py-6 sm:grid-cols-[8rem_minmax(0,1fr)]">
              <p className="text-quiet"><Copy>{paper.date}</Copy></p>
              <div>
                <h3 className="title-sm">
                  {paper.href ? <a href={paper.href} className="link"><Copy>{paper.title}</Copy></a> : <Copy>{paper.title}</Copy>}
                </h3>
                <p className="mt-2 text-quiet"><Copy>{paper.summary}</Copy></p>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t border-line-strong pt-6 pb-8">
          <h3 className="title-sm">Writing</h3>
          <ul className="mt-3">
            {articles.map((article) => (
              <li key={article.href} className="grid gap-x-8 gap-y-1 border-t border-line py-4 first:border-0 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <p className="text-quiet"><Copy>{article.year}</Copy></p>
                <div>
                  <a href={article.href} className="link text-lg"><Copy>{article.title}</Copy></a>
                  <p className="mt-1 text-quiet"><Copy>{article.summary}</Copy></p>
                </div>
              </li>
            ))}
          </ul>
          <a href={medium} className="link mt-2 inline-block py-2">More on Medium</a>
        </div>
        <div className="border-t border-line-strong pt-6">
          <h3 className="title-sm">How I lead</h3>
          <div className="mt-3">
            {principles.map((item, i) => (
              <details key={i} className="border-t border-line first:border-0">
                <summary className="summary text-lg"><Copy>{item.title}</Copy></summary>
                <p className="max-w-[60ch] pb-5 leading-relaxed text-quiet"><Copy>{item.body}</Copy></p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Career({ withPortrait = false }: { withPortrait?: boolean }) {
  return (
    <section aria-labelledby="career-title" className="border-t border-line">
      <div className="shell grid gap-8 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <h2 id="career-title" className="title-lg">Career</h2>
          {withPortrait && <Portrait sizes="(min-width: 768px) 300px, 240px" className="mt-8 h-auto w-60 md:w-full md:max-w-75" />}
          <p className="mt-6"><Link href="/about/" className="link">Read the full story</Link></p>
        </div>
        <div className="md:col-span-8">
          {[...timeline, ...education].map((item, i) => (
            <details key={i} open={i === 0} className="border-t border-line-strong">
              <summary className="summary py-4">
                <span className="inline-grid w-[calc(100%-2rem)] gap-x-8 gap-y-1 align-top sm:grid-cols-[minmax(0,1fr)_auto]">
                  <span className="text-xl"><Copy>{item.role}</Copy></span>
                  <span className="text-quiet tabular-nums"><Copy>{item.period}</Copy></span>
                </span>
              </summary>
              <div className="pb-6 pl-5">
                <p><Copy>{item.place}</Copy></p>
                {item.summary && <p className="mt-2 max-w-[60ch] leading-relaxed text-quiet"><Copy>{item.summary}</Copy></p>}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
