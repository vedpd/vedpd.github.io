import type { Text } from "./draft";

type Point = { term: string; text: Text };

export const learnPath = {
  name: "LearnPath" as Text,
  title: "Turning free YouTube videos into a study plan that fits your time" as Text,
  href: "https://learnpath-khaki.vercel.app",
  points: [
    {
      term: "Problem",
      text: "YouTube has excellent free lessons, but search doesn\u2019t put them in learning order or fit them to the hours you have.",
    },
    {
      term: "What it does",
      text: "Say what you want to learn, what you already know and how much time you have. LearnPath returns an ordered playlist from 501 selected videos, with the foundations first.",
    },
    {
      term: "Result",
      text: "Across 54 test scenarios, every path stayed within the time budget and kept the prerequisites in order. Simply taking the top-ranked videos broke that order in 37% of paths.",
    },
  ] as Point[],
  method: [
    {
      term: "How I tested it",
      text: "I compared eight ranking methods on 298 labelled examples. I labelled some myself, and a council of AI models labelled the rest after passing an agreement check against my labels.",
    },
    {
      term: "What I decided",
      text: "The simplest method, TF-IDF, went live. None of the more complex models beat it clearly enough to justify the switch.",
    },
  ] as Point[],
  credit: "Started as my master\u2019s capstone. AI-assisted tools were used for the front end and for reviews." as Text,
};

export const otherProjects: { name: Text; context: Text; body: Text; link?: { label: string; href: string } }[] = [
  {
    name: "Market Mover Daily Brief",
    context: "Team of three, master\u2019s NLP project",
    body: "An agent workflow that finds the day\u2019s biggest stock moves and gathers related news. I built the data pipeline and the tests.",
  },
  {
    name: "Explaining credit risk models",
    context: "Personal project",
    body: "Can you see why a model turned someone down? I compared models that are readable by design with tools that explain a “black box” model, on public loan data. The explanations also exposed a data leak: one input was giving away the answer.",
    link: { label: "See the notebook", href: "https://github.com/vedpd/interpretML" },
  },
];
