import type { Metadata } from "next";
import { Copy } from "@/components/copy";
import { education, profile, story, timeline, type Milestone } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Career story and timeline of ${profile.name}.`,
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <div className="shell pt-14 pb-24 md:pt-24 md:pb-32">
      <h1 className="title-xl">About</h1>
      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
        <div className="prose md:col-span-9 md:col-start-4">
          {story.map((paragraph, i) => <p key={i}><Copy>{paragraph}</Copy></p>)}
        </div>
      </div>
      <h2 className="title-lg mt-20 md:mt-28">Career</h2>
      <Milestones items={timeline} />
      <h2 className="title-lg mt-20 md:mt-28">Education</h2>
      <Milestones items={education} />
    </div>
  );
}

function Milestones({ items }: { items: Milestone[] }) {
  return (
    <ol className="mt-8 border-t border-line-strong">
      {items.map((item, i) => (
        <li key={i} className="grid gap-x-8 gap-y-2 border-b border-line py-7 md:grid-cols-12 md:items-baseline">
          <p className="text-quiet tabular-nums md:col-span-3"><Copy>{item.period}</Copy></p>
          <div className="md:col-span-9">
            <h3 className="title-md"><Copy>{item.role}</Copy></h3>
            <p className="mt-1"><Copy>{item.place}</Copy></p>
            {item.summary && (
              <p className="mt-3 max-w-[60ch] leading-relaxed text-quiet"><Copy>{item.summary}</Copy></p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
