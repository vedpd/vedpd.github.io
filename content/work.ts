import { needed, type Text } from "./draft";

export type CaseStudy = {
  slug: string;
  sector: Text;
  title: Text;
  summary: Text;
  facts: { label: string; value: Text }[];
  problem: Text[];
  decision: Text[];
  delivery: Text[];
  result: Text[];
};

const outline = (slug: string, hint: string): CaseStudy => ({
  slug,
  sector: needed("Sector"),
  title: needed(hint),
  summary: needed("One sentence: the decision, and what changed"),
  facts: [
    { label: "Role", value: needed("Your role") },
    { label: "Organisation", value: needed("Employer, or an anonymous description") },
    { label: "Team", value: needed("Team size and make-up") },
    { label: "Period", value: needed("Dates") },
  ],
  problem: [needed("What was going wrong, for whom, and what it cost")],
  decision: [needed("The call you made, and the options you turned down")],
  delivery: [needed("How the team built it and got people using it")],
  result: [needed("The measured outcome, and how it was measured")],
});

// Slugs become public URLs. Rename the outline slugs before publishing.
export const caseStudies: CaseStudy[] = [
  outline("case-study-one", "Your strongest recent case study"),
  outline("case-study-two", "A case study from a second sector or problem"),
  {
    slug: "insurance-work-allocation",
    sector: "Insurance",
    title: "Allocating insurance work with less rework",
    summary:
      "An optimisation approach to assigning tasks, alongside a plan for handling noisy data.",
    facts: [
      { label: "Role", value: "Senior Consultant, analysis team lead" },
      { label: "Organisation", value: "Deloitte Consulting, for insurance clients" },
      { label: "Team", value: needed("Who worked on this project") },
      { label: "Period", value: needed("Project dates") },
    ],
    problem: [
      "Tasks were not being allocated efficiently, and the team was spending effort on rework. The insurance data was noisy.",
      needed("How large the problem was"),
    ],
    decision: [
      "Design a technical roadmap for dealing with noise in the data, and build an optimisation solution for allocating the tasks.",
      needed("Which alternatives you considered"),
    ],
    delivery: [needed("How the solution was built, tested and introduced to the team")],
    result: [
      "Tasks were allocated more efficiently, which saved the team rework.",
      needed("The amount of rework saved, if you can share it"),
    ],
  },
];
