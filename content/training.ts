import type { Text } from "./draft";

export const training = {
  title: "Training for teams that have to use it" as Text,
  intro:
    "At Deloitte I ran internal training on putting analytical tools to work across projects. I now lead a data science organisation, so what I teach comes from systems people use every day." as Text,
  groups: [
    {
      audience: "For data and engineering teams",
      topics: [
        {
          name: "Machine learning",
          covers: "Framing the problem, building a sound baseline and testing it fairly.",
          sample: { label: "Try the Decision Lab", href: "#lab" },
        },
        {
          name: "Deep learning",
          covers: "When neural networks earn their extra cost, and how to train and check them.",
        },
        {
          name: "Generative AI",
          covers: "Building with LLMs and agents, and measuring whether the output is good enough.",
        },
        {
          name: "Machine learning system design",
          covers: "Taking a model from notebook to a monitored service people rely on.",
          sample: { label: "Explore the architecture", href: "#systems" },
        },
      ],
    },
    {
      audience: "For business teams",
      topics: [
        {
          name: "AI tools for everyday productivity",
          covers: "Choosing useful tools, fitting them into real work and checking what they produce.",
        },
      ],
    },
  ] as {
    audience: Text;
    topics: { name: Text; covers: Text; sample?: { label: string; href: string } }[];
  }[],
};
