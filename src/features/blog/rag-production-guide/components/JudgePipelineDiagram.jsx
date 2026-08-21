import { memo } from "react";
import { FlowDiagram } from "./FlowDiagram";

/* Chapter 75's required diagram: the judge-model pipeline — reuses FlowDiagram rather than a
   bespoke component, since this is a straightforward linear flow. */
export const JudgePipelineDiagram = memo(function JudgePipelineDiagram() {
  return (
    <FlowDiagram
      steps={[
        { label: "Candidate answer", sub: "+ retrieved context", col: "#3b82f6" },
        { label: "Rubric", sub: "faithfulness, relevance, clarity", col: "#8b5cf6" },
        { label: "Judge model", sub: "scores against the rubric", col: "#f472b6" },
        { label: "Score", sub: "calibrated against human labels", col: "#10b981" },
      ]}
      caption="A separate model, prompted with an explicit rubric, scoring what the generator produced."
    />
  );
});
