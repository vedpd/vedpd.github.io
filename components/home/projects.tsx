import { Copy } from "@/components/copy";
import type { Text } from "@/content/draft";
import { learnPath, otherProjects } from "@/content/projects";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-6 border-t border-line">
      <div className="shell py-16 md:py-24">
        <h2 id="projects-title" className="title-lg">Built by me and with teams</h2>
        <div className="mt-8 grid gap-x-12 gap-y-8 border-t border-line-strong py-8 md:pb-12 lg:grid-cols-2">
          <div>
            <p className="text-quiet"><Copy>{learnPath.name}</Copy></p>
            <h3 className="title-lg mt-3"><Copy>{learnPath.title}</Copy></h3>
            <p className="mt-6"><a href={learnPath.href} className="button-primary">Try LearnPath</a></p>
            <p className="mt-6 max-w-[48ch] text-quiet"><Copy>{learnPath.credit}</Copy></p>
          </div>
          <div>
            <Points items={learnPath.points} />
            <details className="mt-4 border-t border-line pt-2">
              <summary className="summary">How I tested it, and what I decided</summary>
              <div className="pt-2 pb-2"><Points items={learnPath.method} /></div>
            </details>
          </div>
        </div>
        <ul className="space-y-10">
          {otherProjects.map((project, i) => (
            <li key={i} className="grid gap-x-12 gap-y-3 border-t border-line pt-8 lg:grid-cols-2">
              <div>
                <h3 className="title-sm"><Copy>{project.name}</Copy></h3>
                <p className="mt-1 text-quiet"><Copy>{project.context}</Copy></p>
              </div>
              <div>
                <p className="leading-relaxed"><Copy>{project.body}</Copy></p>
                {project.link && (
                  <a href={project.link.href} className="link mt-1 inline-block py-2">{project.link.label}</a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Points({ items }: { items: { term: string; text: Text }[] }) {
  return (
    <dl className="space-y-4">
      {items.map((item) => (
        <div key={item.term} className="grid gap-x-6 gap-y-1 sm:grid-cols-[8rem_minmax(0,1fr)]">
          <dt className="font-medium text-cyan">{item.term}</dt>
          <dd className="leading-relaxed"><Copy>{item.text}</Copy></dd>
        </div>
      ))}
    </dl>
  );
}
