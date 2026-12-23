"use client";

import { Fragment, useId, useState } from "react";

const columns = ["md:col-start-1", "md:col-start-2", "md:col-start-3", "md:col-start-4", "md:col-start-5"];

type Props = {
  id: string;
  title: string;
  intro: string;
  /** Exactly five, to fit the map. */
  steps: { name: string; details: { term: string; text: string }[] }[];
  start?: number;
  /** Labels a line running from the last step back to the first. */
  loop?: string;
};

/** On phones each step opens in place; from tablet up the steps form a map with one panel. */
export function Explorer({ id, title, intro, steps, start = 0, loop }: Props) {
  const uid = useId();
  const [open, setOpen] = useState(start);

  return (
    <section id={id} aria-labelledby={`${uid}-title`} className="scroll-mt-6 bg-field">
      <div className="shell pt-14 md:pt-20">
        <h2 id={`${uid}-title`} className="title-lg">{title}</h2>
        <p className="mt-3 max-w-[60ch] text-lg text-field-quiet">{intro}</p>
      </div>
      <div className="relative mt-8 md:mt-12 md:grid md:grid-cols-[repeat(5,minmax(0,1fr))]">
        <div aria-hidden className="absolute inset-x-[10%] top-[29px] hidden h-0.5 bg-field-quiet md:block" />
        {steps.map((step, i) => {
          const chosen = i === open;
          return (
            <Fragment key={step.name}>
              <button
                type="button"
                aria-expanded={chosen}
                aria-controls={chosen ? `${uid}-panel` : undefined}
                onClick={() => setOpen(i)}
                className={`group relative flex min-h-14 w-full cursor-pointer items-center gap-4 border-t border-white/30 px-5 text-left text-lg font-medium sm:px-8 md:row-start-1 md:flex-col md:justify-start md:gap-3 md:border-0 md:px-2 md:pb-4 md:text-center md:leading-tight ${columns[i]}`}
              >
                <span
                  aria-hidden
                  className={`size-5 shrink-0 rounded-full border-2 border-field-quiet transition-colors duration-150 md:size-15 md:ring-8 md:ring-field ${chosen ? "bg-cyan" : "bg-field group-hover:bg-white/20"}`}
                />
                {step.name}
              </button>
              {chosen && (
                <dl
                  id={`${uid}-panel`}
                  className="grid gap-6 bg-surface px-5 py-7 sm:px-8 md:col-span-full md:row-start-3 md:grid-cols-3 md:gap-12 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:py-10"
                >
                  {step.details.map(({ term, text }) => (
                    <div key={term} className={step.details.length === 1 ? "max-w-[60ch] md:col-span-full" : ""}>
                      <dt className="font-medium text-cyan">{term}</dt>
                      <dd className="mt-2 text-lg leading-normal">{text}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </Fragment>
          );
        })}
        {loop && (
          <p className="hidden pt-4 pb-10 text-center text-field-quiet md:col-span-full md:row-start-2 md:block">
            <span className="mx-[10%] block rounded-b-xl border-2 border-t-0 border-dashed border-field-quiet px-4 pt-3 pb-3">
              {loop}
            </span>
          </p>
        )}
        {!loop && <div aria-hidden className="hidden h-8 md:col-span-full md:row-start-2 md:block" />}
      </div>
    </section>
  );
}
