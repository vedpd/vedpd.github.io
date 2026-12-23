import type { Text } from "./draft";

export const profile = {
  name: "Ved Prakash Dwivedi",
  siteUrl: "https://vedpd.github.io",
  description:
    "Ved Prakash Dwivedi leads teams that turn machine learning into business decisions, and trains teams and individuals in machine learning and AI.",
  headline: "I lead teams that turn machine learning into business decisions." as Text,
  offer: "I also train teams to put analytics and machine learning to work on real projects." as Text,
  intro:
    "I lead data science across merchandising, pricing and customer AI. Before that I built credit risk and fraud models in fintech, and spent nearly nine years in consulting." as Text,
  currentRole: "Senior Manager, Data Science, Lowe’s India" as Text,
  linkedIn: "https://www.linkedin.com/in/vedprakashdwivedi",
  links: [
    { label: "GitHub", href: "https://github.com/vedpd" },
    { label: "Kaggle", href: "https://www.kaggle.com/vedprakashdwivedi" },
  ],
};

export const contact: { title: Text; body: Text }[] = [
  { title: "Leadership roles", body: "Talk to me about leading data science and AI teams." },
  { title: "Team training", body: "Ask about a session for your company." },
  { title: "Individual learning", body: "Ask about learning one to one or in a small group." },
];

export type Impact = { figure: Text; statement: Text; context: Text };

export const impact: Impact[] = [
  {
    figure: "+2.0%",
    statement: "gross margin return on inventory, in a randomized store test at Lowe’s",
    context: "Next Best Bay, which tells store teams which bays need attention first.",
  },
  {
    figure: "12 to 29",
    statement: "people in the Data Science Centre of Excellence I lead",
    context: "Lowe’s India, across merchandising, pricing and customer AI.",
  },
  {
    figure: "70% to 90%",
    statement: "accuracy when matching competitor product attributes to our own",
    context: "Competitive Intelligence at Lowe’s India, checked against human-labelled data.",
  },
];

export const principles: { title: Text; body: Text }[] = [
  {
    title: "Start with the decision",
    body: "Before choosing a model, name the decision it will change, who makes it and what a wrong answer costs.",
  },
  {
    title: "Measure against a fair comparison",
    body: "A result counts when it holds up against what would have happened anyway.",
  },
  {
    title: "Give teams the whole problem",
    body: "People do better work when they own an outcome from first question to daily use.",
  },
];

export const story: Text[] = [
  "I started in 2013 at Deloitte, running requirement workshops with insurance teams and turning what they told us into systems they could use.",
  "The work moved steadily towards data: reporting, automated validation, then machine learning and optimisation. I also ran internal training on putting analytical tools to work across projects.",
  "After Deloitte I worked on data science at EY, then led a team building credit risk and fraud models at Paytm. I now lead data science across merchandising, pricing and customer AI at Lowe’s India.",
];

export type Milestone = { period: Text; role: Text; place: Text; summary?: Text };

export const timeline: Milestone[] = [
  {
    period: "May 2024 to present",
    role: "Senior Manager, Data Science",
    place: "Lowe’s India",
    summary: "I lead the Data Science Centre of Excellence across merchandising, pricing and customer AI.",
  },
  {
    period: "July 2022 to March 2024",
    role: "Senior Technical Lead Data Scientist",
    place: "Paytm",
    summary: "I led seven data scientists building credit risk and fraud models for lending.",
  },
  {
    period: "December 2021 to July 2022",
    role: "Associate Manager, Data Science",
    place: "EY",
    summary: "I led work matching people’s skills to project demand, and tested explainable credit risk models.",
  },
  {
    period: "January 2013 to November 2021",
    role: "Business Technology Analyst to Senior Consultant",
    place: "Deloitte",
    summary: "I moved from requirements and design into data science, and ran internal training on analytical tools.",
  },
];

export const education: Milestone[] = [
  { period: "2026", role: "MS, Applied Artificial Intelligence", place: "University of San Diego" },
  { period: "2019", role: "Postgraduate programme in data science", place: "INSOFE" },
  { period: "2008 to 2012", role: "Bachelor of Technology", place: "NIT Jamshedpur" },
];
