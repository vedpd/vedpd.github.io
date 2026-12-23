"use client";

import { Fragment, useId, useState } from "react";
import { stages } from "@/content/systems";

const columns = ["md:col-start-1", "md:col-start-2", "md:col-start-3", "md:col-start-4", "md:col-start-5"];

/** On phones each stage opens in place; from tablet up the stages form a map with one panel. */
export function Systems() {
  const id = useId();
  const [open, setOpen] = useState(3);

  return (
    <section id="systems" aria-labelledby={`${id}-title`} className="scroll-mt-6 bg-field">
      <div className="shell pt-14 md:pt-20">
        <h2 id={`${id}-title`} className="title-lg">How a machine learning decision reaches a person</h2>
        <p className="mt-3 max-w-[60ch] text-lg text-field-quiet">
          A reference architecture. Choose a stage to see what it does and how it fails.
        </p>
      </div>
      <div className="relative mt-8 md:mt-12 md:grid md:grid-cols-[repeat(5,minmax(0,1fr))]">
        <div aria-hidden className="absolute inset-x-[10%] top-[29px] hidden h-0.5 bg-field-quiet md:block" />
        {stages.map((stage, i) => {
          const chosen = i === open;
          return (
            <Fragment key={stage.name}>
              <button
                type="button"
                aria-expanded={chosen}
                aria-controls={chosen ? `${id}-panel` : undefined}
                onClick={() => setOpen(i)}
                className={`group relative flex min-h-14 w-full cursor-pointer items-center gap-4 border-t border-white/30 px-5 text-left text-lg font-medium sm:px-8 md:row-start-1 md:flex-col md:gap-3 md:border-0 md:px-2 ${columns[i]}`}
              >
                <span
                  aria-hidden
                  className={`size-5 shrink-0 rounded-full border-2 border-field-quiet transition-colors duration-150 md:size-15 md:ring-8 md:ring-field ${chosen ? "bg-cyan" : "bg-field group-hover:bg-white/20"}`}
                />
                {stage.name}
              </button>
              {chosen && (
                <dl
                  id={`${id}-panel`}
                  className="grid gap-6 bg-surface px-5 py-7 sm:px-8 md:col-span-full md:row-start-3 md:grid-cols-3 md:gap-12 md:px-[max(2rem,calc((100vw-80rem)/2+2rem))] md:py-10"
                >
                  {[
                    ["What it does", stage.does],
                    ["How it fails", stage.fails],
                    ["What a leader should ask", stage.ask],
                  ].map(([term, text]) => (
                    <div key={term}>
                      <dt className="font-medium text-cyan">{term}</dt>
                      <dd className="mt-2 text-lg leading-normal">{text}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </Fragment>
          );
        })}
        <p className="hidden pt-4 pb-10 text-center text-field-quiet md:col-span-full md:row-start-2 md:block">
          <span className="mx-[10%] block rounded-b-xl border-2 border-t-0 border-dashed border-field-quiet px-4 pt-3 pb-3">
            Monitoring sends results back to the start
          </span>
        </p>
      </div>
    </section>
  );
}
