import { Copy } from "@/components/copy";
import { profile } from "@/content/profile";
import { Portrait } from "./portrait";

export function Hero() {
  return (
    <section className="shell fade-in grid gap-x-20 gap-y-10 py-14 md:grid-cols-[minmax(0,1fr)_240px] md:py-24 lg:grid-cols-[minmax(0,1fr)_300px]">
      <h1 className="title-xl"><Copy>{profile.headline}</Copy></h1>
      <Portrait
        sizes="(min-width: 1024px) 300px, (min-width: 768px) 240px, 160px"
        eager
        className="aspect-[4/5] w-40 object-cover md:row-span-2 md:w-full"
      />
      <div className="flex flex-wrap gap-x-16 gap-y-6 self-end text-lg leading-relaxed text-quiet">
        <p className="flex-[2_1_300px]"><Copy>{profile.intro}</Copy></p>
        <div className="flex-[1_1_200px]">
          <p className="text-text"><Copy>{profile.currentRole}</Copy></p>
          <p className="mt-2"><Copy>{profile.offer}</Copy></p>
        </div>
      </div>
    </section>
  );
}
