export const stages = [
  {
    name: "Data",
    does: "Collects the events and records the decision depends on.",
    fails: "A source changes its format, and nobody notices for weeks.",
    ask: "Who owns each source, and who tells us when it changes?",
  },
  {
    name: "Features",
    does: "Turns raw records into signals, the same way in training and in live use.",
    fails: "Training sees information that will not exist at decision time.",
    ask: "Would we have known this on the day?",
  },
  {
    name: "Model",
    does: "Scores each case from the signals available.",
    fails: "It performs well on average and badly for a group that matters.",
    ask: "Where is it weakest, and who is affected?",
  },
  {
    name: "Decision",
    does: "Combines the score with costs, rules and limits to choose an action.",
    fails: "The cutoff was set once and never revisited as costs moved.",
    ask: "What does each kind of mistake cost us today?",
  },
  {
    name: "People",
    does: "Shows the action to someone who can accept, change or refuse it.",
    fails: "The advice is right, but arrives too late or without a reason.",
    ask: "How often do people override it, and why?",
  },
];
