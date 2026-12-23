import type { Text } from "./draft";

export type Paper = { date: Text; title: Text; summary: Text; href?: string };

export const research: Paper[] = [
  {
    date: "2026",
    title: "OPTIMUS: Optimization Productivity Tool for Intelligent Management of Utilizable Space",
    summary: "A tool for managing usable space. Co-author, arXiv preprint.",
    href: "https://arxiv.org/abs/2605.14430",
  },
  {
    date: "2026",
    title: "Agentic-Augmented Unified Framework for Anomaly Detection and Regression",
    summary: "ASCML 2026, BITS Pilani Goa.",
  },
];
