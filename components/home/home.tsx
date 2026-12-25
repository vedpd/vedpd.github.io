import { AfterHours } from "./after-hours";
import { Hero } from "./hero";
import { Projects } from "./projects";
import { Career, Impact, Lab, Research, Training, WorkIndex } from "./sections";
import { Systems } from "./systems";

export function Home() {
  return (
    <>
      <Hero />
      <WorkIndex />
      <Projects />
      <Impact />
      <Systems />
      <Lab />
      <Training />
      <Research />
      <AfterHours />
      <Career />
    </>
  );
}
