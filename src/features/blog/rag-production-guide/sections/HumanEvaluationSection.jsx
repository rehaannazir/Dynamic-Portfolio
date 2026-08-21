import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { KeyTakeaways } from "../components/KeyTakeaways";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { EvaluationDashboard } from "../components/EvaluationDashboard";

/* ── CHAPTER 76 — HUMAN EVALUATION ─────────────────────────
   Part IX · Evaluation · Advanced · 8 min · depends on Ch.75
   Closes Part IX (Ch.68-76): KeyTakeaways + Part-boundary Quiz checkpoint. */
export function HumanEvaluationSection({ go }) {
  return (
    <>
      <ChapterHeader num="76" part="Part IX — Evaluation" difficulty="Advanced" time="8 min"
        depends={[{ id: "llm-as-a-judge", label: "LLM-as-a-Judge" }]} go={go} color="#10b981" />
      <h2 id="human-evaluation">Human Evaluation</h2>

      <LearningGoalCard goals={[
        "Design a structured human review workflow that complements automated metrics",
        "Turn raw user feedback into something that actually improves the system over time",
        "See every metric from this Part working together on one problem-diagnosis dashboard",
      ]} />

      <p>
        Chapter 75's judge model scales evaluation to thousands of examples cheaply. It doesn't replace the one evaluator that actually represents the end user's judgment — a human. This closing chapter of Part IX is about where human review fits, and how it feeds back into everything else this Part built.
      </p>

      <h3>Guidelines, agreement, and a real feedback loop</h3>
      <p>
        Structured human review needs clear annotation guidelines — the same rubric discipline Chapter 75's judge prompts needed, now for people — and a way to check inter-annotator agreement, since two reviewers disagreeing on what counts as "faithful" means the guidelines themselves need work before the labels are trustworthy. The part most systems get wrong isn't the review itself — it's what happens after. A thumbs-up/thumbs-down button that doesn't feed back into the golden dataset (Chapter 63's eval gate) or the ongoing evaluation suite isn't a feedback loop, it's a UI element that goes nowhere.
      </p>

      <h3>Every metric from this Part, on one dashboard</h3>
      <p>
        Toggle a specific production problem below and watch precision, recall, faithfulness, and NDCG move independently — proof that no single number, automated or human-labeled, tells the whole diagnostic story on its own.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <EvaluationDashboard />
      </Reveal>

      <Callout icon={X} color="#f59e0b">
        Common mistake: collecting user thumbs-up/down feedback but never routing it anywhere — not into the golden dataset, not into the eval suite, not into anything that changes on the next deploy. Feedback that goes nowhere isn't a feedback loop, no matter how much of it accumulates.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How would you turn raw user thumbs-up/down feedback into something that actually improves the system over time?"</strong> Route negative feedback into a review queue where a human labels what actually went wrong, add confirmed failure cases to the golden dataset Chapter 63's CI eval gate checks against, and periodically re-calibrate the LLM judge from Chapter 75 against the growing set of human labels — so raw signal becomes structured data that changes what ships next, not just a number in a dashboard.
      </p>

      <Quiz
        question="Order these from cheapest/most-scalable to most-expensive/most-trustworthy."
        options={[
          "Human review → automated metrics → LLM-as-a-judge",
          "Automated metrics → LLM-as-a-judge → human review",
          "LLM-as-a-judge → human review → automated metrics",
        ]}
        correct={1}
        explain="Automated metrics (Ch.68-71) are cheapest and run on every example. LLM-as-a-judge (Ch.75) costs more but scales further than humans. Human review is the most expensive and least scalable, and also the ground truth the other two layers are ultimately calibrated against."
      />

      <KeyTakeaways go={go} part="Part IX" items={[
        { id: "precision", text: "Precision (Ch.68): of what was retrieved, how much was actually relevant." },
        { id: "recall", text: "Recall (Ch.69): of what's actually relevant, how much did retrieval find." },
        { id: "mrr", text: "MRR (Ch.70): rewards finding a relevant result quickly, using only the first hit's rank." },
        { id: "ndcg", text: "NDCG (Ch.71): the most complete retrieval metric — accounts for every relevant hit's rank at once." },
        { id: "faithfulness", text: "Faithfulness (Ch.72): checks the generated answer's claims against retrieved context — a generation-side metric." },
        { id: "context-recall", text: "Context Recall (Ch.73): checks whether retrieved context contains everything a ground-truth answer needs." },
        { id: "hallucination-detection", text: "Hallucination Detection (Ch.74): three distinct sub-types, each pointing at a different fix." },
        { id: "llm-as-a-judge", text: "LLM-as-a-Judge (Ch.75): scales SUPPORTED/UNSUPPORTED judgment calls cheaply, with a real self-preference-bias risk." },
      ]} />

      <SummaryCard points={[
        "Human review needs the same rubric discipline as an LLM judge, plus inter-annotator agreement checks to validate the guidelines themselves.",
        "Feedback only improves the system if it's routed somewhere — the golden dataset, the eval suite, or judge recalibration.",
        "No single evaluation layer is sufficient: automated metrics scale cheaply but shallowly, LLM judges scale further but need calibration, and human review is the expensive ground truth underneath both.",
      ]} />

      <p>
        That closes Part IX — you now know how to build, harden, and rigorously measure a RAG system. Part X is where every technique from every earlier Part gets applied together, end to end, on real project shapes — starting with the simplest one that's still genuinely useful.
      </p>

      <ChapterPrevNext
        prev={{ id: "llm-as-a-judge", title: "LLM-as-a-Judge" }}
        next={{ id: "project-pdf-chatbot", title: "Project: PDF Chatbot" }}
        go={go}
      />
    </>
  );
}
