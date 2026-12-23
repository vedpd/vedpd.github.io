import type { Text } from "./draft";

export type CaseStudy = {
  slug: string;
  project: Text;
  title: Text;
  summary: Text;
  facts: { label: string; value: Text }[];
  problem: Text[];
  decision: Text[];
  delivery?: Text[];
  /** Exactly five steps, shown as an explorable map in place of the delivery section. */
  steps?: { name: string; text: string }[];
  result: Text[];
};

const role = [
  { label: "Role", value: "Senior Manager, Data Science" },
  { label: "Organisation", value: "Lowe’s India" },
];

// Slugs become public URLs.
export const caseStudies: CaseStudy[] = [
  {
    slug: "next-best-bay",
    project: "Next Best Bay",
    title: "Telling store teams which task matters most",
    summary: "A ranked list of store work, improved version by version and proven in a randomized store test.",
    facts: [...role, { label: "How it was measured", value: "Randomized store test" }],
    problem: [
      "Store work was planned in Excel, with no consistent way to rank which bays needed attention first.",
    ],
    decision: [
      "Start with a simple weighted score and improve it, version by version.",
      "The first version ranked bays on sales alone. Later versions added margin and return on inventory, then the time since each bay was last serviced.",
    ],
    delivery: [
      "Each version ran as a 12-week experiment before the national rollout.",
      "Store managers received a ranked list and worked from it. The order was fixed, so every store followed the same logic.",
    ],
    result: [
      "In a randomized store test, gross margin return on inventory rose 2.0%, margin 1.0% and sales 0.7%, with 1.0% less inventory.",
    ],
  },
  {
    slug: "competitive-intelligence",
    project: "Competitive Intelligence",
    title: "Seeing where competitors have products we don’t",
    summary: "A council of two models checks the output, which helped raise accuracy from 70% to 90%.",
    facts: [...role, { label: "How it was measured", value: "Human-labelled data" }],
    problem: [
      "Every retailer describes products differently. The same feature can have another name, and the same value can be written several ways, so comparing ranges at scale was difficult.",
    ],
    decision: [
      "Split the job into steps that can each be checked and fixed, rather than ask one model to do everything.",
    ],
    steps: [
      {
        name: "Product group classifier",
        text: "A RoBERTa model places each competitor product in the right product group, so like is compared with like.",
      },
      {
        name: "Attribute mapper",
        text: "An LLM matches the competitor’s attribute names to ours, such as “colour family” to “finish”.",
      },
      {
        name: "Attribute value grouper",
        text: "An LLM brings together values that mean the same thing, such as “SS” and “stainless steel”.",
      },
      {
        name: "LLM council",
        text: "Two models judge the mapper’s and grouper’s output. When they disagree, a domain expert decides.",
      },
      {
        name: "Competitive overlay",
        text: "A similarity model places competitor products beside our own, showing gaps and overlaps.",
      },
    ],
    result: [
      "On human-labelled data, accuracy rose from 70% to 90% once the council’s checks showed the team what to fix.",
      "Merchants use it to compare product groups with competitors near each store, find gaps and decide which products to add next.",
    ],
  },
  {
    slug: "item-data-quality-engine",
    project: "Item Data Quality Engine",
    title: "Catching product data errors before customers do",
    summary: "A cheap model decides what the expensive one needs to see, cutting running costs by about 80%.",
    facts: [...role, { label: "How returns were measured", value: "Before and after launch" }],
    problem: ["Customers were returning items because the online details didn’t match the product."],
    decision: [
      "Stop sending every image to an expensive model.",
      "An open-source model first checks what each image contains and keeps only the relevant ones. A lightweight OpenAI model then handles those.",
    ],
    delivery: [
      "The engine compares product content with the listing and corrects what doesn’t match. When it’s unsure, a person reviews the case.",
    ],
    result: [
      "Running costs fell by about 80%, listing became 78% faster and precision reached 94%. Returns were 25% lower after launch than before.",
    ],
  },
];
