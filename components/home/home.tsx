import type { Design } from "@/content/site";
import { BriefingHero, DecisionHero } from "./heroes";
import { Projects } from "./projects";
import { Career, Impact, Lab, Research, Training, WorkFeature, WorkIndex } from "./sections";
import { Systems } from "./systems";

export function Home({ design }: { design: Design }) {
  if (design === "briefing") {
    return (
      <>
        <BriefingHero />
        <WorkIndex />
        <Projects />
        <Impact />
        <Systems />
        <Lab intro="A model gives a score. Someone still has to decide where to draw the line." />
        <Training />
        <Research />
        <Career />
      </>
    );
  }
  return (
    <>
      <DecisionHero />
      <Impact />
      <WorkFeature />
      <Projects />
      <Systems />
      <Lab intro="The same curve as above, with the assumption that matters most now in your hands." />
      <Training />
      <Research />
      <Career withPortrait />
    </>
  );
}
