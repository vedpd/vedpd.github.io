import { Explorer } from "@/components/explorer";
import { stages } from "@/content/systems";

export function Systems() {
  return (
    <Explorer
      id="systems"
      title="How a machine learning decision reaches a person"
      intro="A reference architecture. Choose a stage to see what it does and how it fails."
      loop="Monitoring sends results back to the start"
      start={3}
      steps={stages.map((stage) => ({
        name: stage.name,
        details: [
          { term: "What it does", text: stage.does },
          { term: "How it fails", text: stage.fails },
          { term: "What a leader should ask", text: stage.ask },
        ],
      }))}
    />
  );
}
