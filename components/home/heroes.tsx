import { Copy } from "@/components/copy";
import { profile } from "@/content/profile";
import { Cutoff } from "./cutoff";
import { Portrait } from "./portrait";

function Role({ className }: { className: string }) {
  return (
    <div className={className}>
      <p className="text-text"><Copy>{profile.currentRole}</Copy></p>
      <p className="mt-2"><Copy>{profile.offer}</Copy></p>
    </div>
  );
}

/** Direction A: the statement and the person. */
export function BriefingHero() {
  return (
    <section className="flex flex-col lg:min-h-[680px] lg:flex-row">
      <div className="fade-in flex flex-1 flex-col justify-between gap-14 px-5 py-14 sm:px-8 md:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <h1 className="title-xl"><Copy>{profile.headline}</Copy></h1>
        <div className="flex flex-wrap gap-x-16 gap-y-6 text-lg leading-relaxed text-quiet">
          <p className="flex-[2_1_300px]"><Copy>{profile.intro}</Copy></p>
          <Role className="flex-[1_1_200px]" />
        </div>
      </div>
      <Portrait sizes="(min-width: 1024px) 36vw, 100vw" eager className="h-[440px] w-full object-cover object-[50%_18%] lg:h-auto lg:w-[36%]" />
    </section>
  );
}

/** Direction C: the statement, then a decision to make. */
export function DecisionHero() {
  return (
    <section>
      <div className="shell fade-in flex flex-wrap items-end gap-x-20 gap-y-8 pt-14 pb-10 md:pt-24 md:pb-12">
        <h1 className="title-xl min-w-0 flex-[999_1_600px]"><Copy>{profile.headline}</Copy></h1>
        <Role className="flex-[1_1_280px] text-lg leading-relaxed text-quiet" />
      </div>
      <Cutoff
        heading="h2"
        title="Approve or decline? Set the cutoff."
        intro="A lending example on synthetic data. Approve too few and you lose good customers; approve too many and losses grow."
        start={34}
      />
    </section>
  );
}
