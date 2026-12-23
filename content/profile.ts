import { needed, proposed, type Text } from "./draft";

export const profile = {
  name: "Ved Prakash Dwivedi",
  siteUrl: "https://vedpd.github.io",
  description: "Portfolio of Ved Prakash Dwivedi, AI and data science leader.",
  headline: proposed("I lead teams that turn machine learning into business decisions."),
  intro: proposed(
    "My career began in insurance consulting, close to the people who had to live with the systems we built. I still start there: with the decision, and who makes it.",
  ),
  currentRole: needed("Current title, employer and city"),
  linkedIn: "https://www.linkedin.com/in/ved-prakash-dwivedi-2054aa17/",
  links: [
    { label: "GitHub", href: "https://github.com/vedpd" },
    { label: "Kaggle", href: "https://www.kaggle.com/vedprakashdwivedi" },
  ],
};

export type Impact = { figure: Text; statement: Text; context: Text };

export const impact: Impact[] = [
  {
    figure: needed("Figure"),
    statement: needed("A business result from your current role"),
    context: needed("How it was measured, and over what period"),
  },
  {
    figure: needed("Figure"),
    statement: needed("The size of the organisation you lead today"),
    context: needed("What changed under your leadership"),
  },
  {
    figure: "16",
    statement: "people led on business process validation for a major insurance client",
    context: "Deloitte Consulting, financial services",
  },
];

export const principles: { title: Text; body: Text }[] = [
  {
    title: proposed("Start with the decision"),
    body: proposed(
      "Before choosing a model, name the decision it will change, who makes it and what a wrong answer costs.",
    ),
  },
  {
    title: proposed("Measure against a fair comparison"),
    body: proposed(
      "A result counts when it holds up against what would have happened anyway. Plan that comparison before launch.",
    ),
  },
  {
    title: proposed("Give teams the whole problem"),
    body: proposed(
      "People do better work when they own an outcome from first question to daily use, rather than one step of it.",
    ),
  },
];

export const story: Text[] = [
  "I started in 2013 at Deloitte, running requirement workshops with insurance teams and turning what they told us into systems they could use.",
  "The work moved steadily towards data: reporting, automated validation, then machine learning and optimisation. By 2020 I was leading a data and business analysis team as a Senior Consultant.",
  needed("What came next: your moves since 2020, and what you are responsible for now"),
];

export type Milestone = { period: Text; role: Text; place: Text; summary: Text };

export const timeline: Milestone[] = [
  {
    period: needed("Start date to present"),
    role: needed("Current role"),
    place: needed("Employer"),
    summary: needed("Your remit, in one or two sentences"),
  },
  {
    period: needed("Dates"),
    role: needed("Roles between Deloitte and today"),
    place: needed("Employers"),
    summary: needed("One sentence for each role"),
  },
  {
    period: needed("2017 to end date"),
    role: "Senior Consultant",
    place: "Deloitte Consulting",
    summary:
      "Led data and business analysis for insurance clients, including a team of 16. Built an optimisation solution for allocating work.",
  },
  {
    period: needed("2015 to 2017 or 2018"),
    role: "Consultant",
    place: "Deloitte Consulting",
    summary:
      "Built reporting on production data and automated the validation suite used for system upgrades.",
  },
  {
    period: "2013 to 2015",
    role: "Business Technology Analyst",
    place: "Deloitte Consulting",
    summary:
      "Ran requirement workshops and designed state-by-state rollouts across several insurance products.",
  },
  {
    period: "2008 to 2012",
    role: "Bachelor of Technology",
    place: "National Institute of Technology, Jamshedpur",
    summary: "Undergraduate engineering degree.",
  },
];
