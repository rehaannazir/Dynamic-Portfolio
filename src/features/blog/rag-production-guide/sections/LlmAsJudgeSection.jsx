import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { JudgePipelineDiagram } from "../components/JudgePipelineDiagram";

/* ── CHAPTER 75 — LLM-AS-A-JUDGE ────────────────────────────
   Part IX · Evaluation · Advanced · 10 min · depends on Ch.72, Ch.74 */
export function LlmAsJudgeSection({ go }) {
  return (
    <>
      <ChapterHeader num="75" part="Part IX — Evaluation" difficulty="Advanced" time="10 min"
        depends={[{ id: "faithfulness", label: "Faithfulness" }, { id: "hallucination-detection", label: "Hallucination Detection" }]} go={go} color="#10b981" />
      <h2 id="llm-as-a-judge">LLM-as-a-Judge</h2>

      <LearningGoalCard goals={[
        "Use a language model to evaluate another model's output at scale",
        "Write a rubric-based judge prompt for faithfulness and relevance",
        "Recognize self-preference bias and know why calibration against human labels matters",
      ]} />

      <p>
        Every check in Chapters 72 through 74 — faithfulness, context recall, hallucination detection — needs something to actually make the SUPPORTED/UNSUPPORTED judgment call. Doing that with a human for every request doesn't scale. LLM-as-a-judge is the answer this book has been quietly leaning on for three chapters, made explicit: use a model to judge a model, at whatever volume evaluation requires.
      </p>

      <h3>A model, a rubric, a score</h3>
      <p>
        A judge model is given the candidate answer, the retrieved context, and an explicit rubric — what counts as faithful, what counts as relevant, how to weigh partial credit — and returns a structured score. This scales to thousands of evaluation examples cheaply, which is exactly what makes Chapter 63's CI eval gate and Chapter 60's sampled hallucination monitoring practical at all.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <JudgePipelineDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="llm_judge.py"
        code={`RUBRIC = """
Score the answer 1-5 on each dimension:
- Faithfulness: does every claim trace back to the provided context?
- Relevance: does the answer actually address the question asked?
Return JSON: {"faithfulness": int, "relevance": int, "reason": str}
"""

def judge(question, context, answer, judge_model="a different model than the generator"):
    return llm.generate(f"{RUBRIC}\\n\\nQuestion: {question}\\nContext: {context}\\nAnswer: {answer}")

# using a DIFFERENT model (or model family) than the generator matters —
# see the self-preference bias warning below`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: using the same model (or model family) as both the generator and the judge without checking for self-preference bias — a judge tends to favor outputs generated in a style similar to its own, including its own past outputs, which quietly inflates scores rather than measuring them honestly. Periodically calibrate judge scores against a sample of real human labels to catch this kind of drift.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's the risk of using the same LLM (or model family) as both your RAG system's generator and its evaluator?"</strong> Self-preference bias — a judge model tends to rate outputs favorably when they're stylistically similar to what it would itself produce, including its own family's outputs. That can systematically inflate scores in a way that looks like good performance but is actually just the judge recognizing its own patterns, which periodic calibration against human labels is what catches.
      </p>

      <Quiz
        question="What is 'self-preference bias' in the context of LLM-as-a-judge evaluation?"
        options={[
          "A judge model running out of context window",
          "A judge model tending to favor outputs from the same or similar models to itself",
          "A bug that always returns the maximum score",
        ]}
        correct={1}
        explain="Self-preference bias is a judge model systematically rating outputs more favorably when they resemble its own generation style — including literally its own outputs — which inflates scores in a way unrelated to actual answer quality."
      />

      <SummaryCard points={[
        "LLM-as-a-judge scales the SUPPORTED/UNSUPPORTED judgment calls Chapters 72-74 depend on to thousands of examples cheaply.",
        "A judge needs an explicit rubric — vague instructions produce inconsistent, uncalibrated scores.",
        "Self-preference bias is real and specific: using the same model family as both generator and judge can inflate scores without anyone noticing, absent periodic calibration.",
      ]}
      />

      <p>
        No automated judge, however well-calibrated, fully replaces the one evaluator that actually represents the end user — human review, next.
      </p>

      <ChapterPrevNext
        prev={{ id: "hallucination-detection", title: "Hallucination Detection" }}
        next={{ id: "human-evaluation", title: "Human Evaluation" }}
        go={go}
      />
    </>
  );
}