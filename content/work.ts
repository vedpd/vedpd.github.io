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
        name: "Category mapping",
        text: "A RoBERTa model places each competitor product in the right category, so like is compared with like.",
      },
      {
        name: "Attribute mapper",
        text: "An LLM matches attributes that mean the same thing but have different names across competitors.",
      },
      {
        name: "Attribute value grouper",
        text: "An LLM groups similar values, so “blue”, “dark blue” and “matte blue” all become “blue”. Fewer one-off values make products easier to compare.",
      },
      {
        name: "LLM evaluation",
        text: "The mapper and the grouper are each evaluated separately by two models. When the models disagree, a domain expert decides.",
      },
      {
        name: "Competitive overlay",
        text: "A similarity model places competitor products beside our own, showing gaps and overlaps.",
      },
    ],
    result: [
      "On human-labelled data, accuracy rose from 70% to 90% as the team fixed the errors this evaluation found.",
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
      "Stop sending every image to an expensive model. First check whether an image contains the detail we need.",
    ],
    steps: [
      {
        name: "Choose the detail",
        text: "Start with one attribute to check, such as height.",
      },
      {
        name: "Read the image",
        text: "An open-source OCR model reads the text in each product image.",
      },
      {
        name: "Keep what’s relevant",
        text: "If the image mentions height, it’s kept. If not, it’s skipped, which saves most of the cost.",
      },
      {
        name: "Extract the value",
        text: "A lightweight OpenAI model pulls out the height.",
      },
      {
        name: "Compare and flag",
        text: "The value is checked against the description page, and any mismatch is flagged. When the engine is unsure, a person reviews it.",
      },
    ],
    result: [
      "Running costs fell by about 80%, listing became 78% faster and precision reached 94%. Returns were 25% lower after launch than before.",
    ],
  },
  {
    slug: "paytm-postpaid-scorecard",
    project: "Paytm A-score",
    title: "Deciding who to lend to, at the moment they apply",
    summary: "Two independent views of each applicant, combined into one lending decision.",
    facts: [
      { label: "Role", value: "Senior Technical Lead Data Scientist" },
      { label: "Organisation", value: "Paytm" },
      { label: "How it was measured", value: "Against the previous scorecard" },
    ],
    problem: [
      "Paytm Postpaid needed to approve more good customers without taking on more bad debt, with a decision made while the customer applied.",
    ],
    decision: [
      "Judge each applicant from two independent views: their credit bureau history, and their own Paytm transactions.",
      "Past data only shows how approved customers repaid. So the first step was a reject inference model, which used when and why earlier applicants were declined to weight the training data. That helped the scores reflect everyone who applies, not only those approved before.",
    ],
    steps: [
      {
        name: "Bureau score",
        text: "A model built on CIBIL data scores applicants with enough CIBIL history. For the rest, a second model uses Experian.",
      },
      { name: "Paytm score", text: "A third model scores the applicant’s Paytm transactions." },
      {
        name: "Ten bands each",
        text: "Both scores are split into ten equal-sized groups, from lowest to highest risk.",
      },
      {
        name: "Cross-tab",
        text: "The two sets of bands form a grid. Each cell shows how much could be lent and how many customers would be likely to default.",
      },
      {
        name: "Cutoff",
        text: "Data science recommends where to draw the line within the company’s risk appetite. The Chief Risk Officer decides.",
      },
    ],
    result: [
      "Compared with the previous scorecard, acquisition rose 1.8% and the bad rate fell by about a tenth.",
    ],
  },
];
