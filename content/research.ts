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

export const articles: { title: Text; year: Text; summary: Text; href: string }[] = [
  {
    title: "From Accidents to Actuarial Accuracy",
    year: "2024",
    summary: "Why a claims model needs its assumptions checked before anyone trusts its predictions.",
    href: "https://vedprakash-nitjsr.medium.com/from-accidents-to-actuarial-accuracy-the-role-of-assumption-validation-in-insurance-claim-amount-03b1a2aaf3b4",
  },
  {
    title: "Unraveling K-Means Clustering in a Distributed Environment",
    year: "2023",
    summary: "How Spark runs clustering on data too big for one machine.",
    href: "https://vedprakash-nitjsr.medium.com/unraveling-k-means-clustering-in-a-distributed-environment-sparks-scalable-approach-4b641b01a656",
  },
  {
    title: "Demystifying Spark Session Configurations",
    year: "2023",
    summary: "The settings that matter when you set up Spark.",
    href: "https://vedprakash-nitjsr.medium.com/demystifying-spark-session-configurations-unleashing-the-power-of-apache-spark-2b7141ff8540",
  },
];

export const medium = "https://medium.com/@vedprakash-nitjsr";
