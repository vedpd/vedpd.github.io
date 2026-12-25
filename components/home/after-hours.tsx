"use client";

import { useRef, useState } from "react";
import { Copy } from "@/components/copy";
import { afterHours } from "@/content/after-hours";

const { game } = afterHours;

export function AfterHours() {
  const [playing, setPlaying] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // On small screens the game takes over swipes, so open it on its own page instead of inline.
  const play = () => {
    if (window.matchMedia("(max-width: 767px)").matches) {
      window.location.href = game.href;
      return;
    }
    setPlaying(true);
  };

  return (
    <section id="after-hours" aria-labelledby="after-hours-title" className="scroll-mt-6 border-t border-line">
      <div className="shell grid gap-x-12 gap-y-10 py-16 md:grid-cols-12 md:items-center md:py-24">
        <div className="md:col-span-5">
          <h2 id="after-hours-title" className="title-lg"><Copy>{afterHours.title}</Copy></h2>
          <p className="title-md mt-6 text-[#ffc93c]"><Copy>{game.name}</Copy></p>
          <p className="mt-3 max-w-[48ch] text-lg leading-relaxed text-quiet"><Copy>{game.story}</Copy></p>
          <p className="mt-3 max-w-[48ch] text-quiet"><Copy>{game.how}</Copy></p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {game.chips.map((chip) => (
              <li key={chip} className="rounded-full border border-line-strong px-3 py-1 text-sm text-quiet">{chip}</li>
            ))}
          </ul>
          <p className="mt-8">
            <a href={game.href} className="link">Play full screen</a>
          </p>
        </div>

        <div className="md:col-span-7">
          <div className="rounded-2xl border-4 border-[#ffc93c] bg-[#1b1b1b] p-2 shadow-[0_8px_0_#b8891a] md:p-3">
            <div className={`relative overflow-hidden rounded-lg bg-ground ${playing ? "h-[620px]" : "aspect-[16/9] md:aspect-[16/10]"}`}>
              {playing ? (
                <iframe
                  ref={frame}
                  src={`${game.href}?lang=en`}
                  title="Rickshaw Rush, playable game"
                  className="absolute inset-0 size-full border-0"
                  allow="autoplay; fullscreen"
                  onLoad={() => frame.current?.focus()}
                />
              ) : (
                <button
                  type="button"
                  onClick={play}
                  className="group absolute inset-0 size-full cursor-pointer"
                  aria-label="Play Rickshaw Rush"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- static export serves this file as is */}
                  <img
                    src={game.cover}
                    alt=""
                    loading="lazy"
                    width={1200}
                    height={675}
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute bottom-4 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center rounded-full border-2 border-[#1b1b1b] bg-[#ffc93c] px-6 text-lg font-semibold text-[#1b1b1b] shadow-[0_4px_0_#1b1b1b] transition-transform duration-150 group-hover:-translate-y-0.5">
                    Play here
                  </span>
                </button>
              )}
            </div>
          </div>
          <p className="mt-3 text-sm text-quiet">Arrow keys or swipe to change lane, up or Space to hop.</p>
        </div>
      </div>
    </section>
  );
}
