import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { HallucinationTaxonomyDiagram } from "../components/HallucinationTaxonomyDiagram";

/* ── CHAPTER 74 — HALLUCINATION DETECTION ──────────────────
   Part IX · Evaluation · Advanced · 9 min · depends on Ch.2, Ch.72
   Closes the loop opened all the way back in Chapter 2. */
export function HallucinationDetectionSection({ go }) {
  return (
    <>
      <ChapterHeader num="74" part="Part IX — Evaluation" difficulty="Advanced" time="9 min"
        depends={[{ id: "why-llms-hallucinate", label: "Why LLMs Hallucinate" }, { id: "faithfulness", label: "Faithfulness" }]} go={go} color="#10b981" />
      <h2 id="hallucination-detection">Hallucination Detection</h2>

      <LearningGoalCard goals={[
        "Distinguish three hallucination sub-types that each need a different fix",
        "Build concrete detection on top of Chapter 72's faithfulness-checking function",
        "Turn Chapter 2's diagnosis into a measured, monitored rate",
      ]} />

      <p>
        Chapter 2 opened this entire book with a diagnosis: an LLM generates fluent text one token at a time, with no built-in mechanism to distinguish true from false. Seventy-two chapters later, this is the chapter that turns that diagnosis into something concrete and measurable — not "the model might make things up," but an actual detection function and a tracked rate.
      </p>

      <h3>Not one failure mode — three</h3>
      <p>
        Treating "hallucination" as one undifferentiated category hides useful information. A <strong>fabricated fact</strong> has no basis anywhere in the retrieved context — the model invented it outright. An <strong>unsupported inference</strong> is subtler: a conclusion that sounds like it follows from the context, but that the context doesn't actually establish. A <strong>misattributed citation</strong> takes a real fact and links it to the wrong source. Each needs a different fix — fabrication points at insufficient grounding instructions, unsupported inference points at a model reasoning past its evidence, misattribution points at citation logic specifically.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <HallucinationTaxonomyDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="hallucination_detect.py"
        code={`def detect_hallucination(answer, context):
    claims = llm.extract_claims(answer)
    flagged = []
    for claim in claims:
        verdict = llm.generate(
            f"Classify this claim relative to the context: "
            f"FABRICATED (no basis at all), UNSUPPORTED (plausible but not established), "
            f"MISATTRIBUTED (real fact, wrong source), or SUPPORTED.\\n\\n"
            f"Claim: {claim}\\n\\nContext: {context}"
        )
        if "SUPPORTED" not in verdict:
            flagged.append((claim, verdict))
    return flagged   # extends Ch.72's faithfulness check with sub-type classification`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: treating every flagged claim the same way once detected. A fabricated fact and an unsupported inference call for different fixes — collapsing them into one "hallucination rate" number is useful for monitoring (Chapter 60) but hides exactly what an engineer needs to know to actually fix the underlying cause.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's the difference between a hallucinated fact and an unsupported inference, and why does the distinction matter for fixing it?"</strong> A hallucinated fact has zero basis in the retrieved context — invented outright. An unsupported inference is a conclusion that sounds plausible given the context but that the context doesn't actually establish. The fix differs: fabrication usually points at weak grounding instructions (Chapter 18), while unsupported inference points at the model reasoning past its evidence, which tighter prompting alone may not fully solve.
      </p>

      <Quiz
        question="Which earlier chapter's function does hallucination detection most directly build on?"
        options={["Chapter 44, Re-ranking", "Chapter 72, Faithfulness", "Chapter 14, Chunking"]}
        correct={1}
        explain="Hallucination detection extends faithfulness checking (Ch.72) with sub-type classification — fabricated, unsupported, or misattributed — rather than introducing a completely separate mechanism."
      />

      <SummaryCard points={[
        "Hallucination has three distinguishable sub-types — fabricated, unsupported inference, misattributed — each pointing at a different fix.",
        "Detection extends Chapter 72's faithfulness check with classification, not a separate mechanism.",
        "This chapter operationalizes Chapter 2's opening diagnosis: hallucination risk becomes a measured, monitored rate, not just a known risk.",
      ]} />

      <p>
        Every metric in this Part so far has been computed by a formula or a script. The next two chapters ask who — or what — should actually be doing the judging.
      </p>

      <ChapterPrevNext
        prev={{ id: "context-recall", title: "Context Recall" }}
        next={{ id: "llm-as-a-judge", title: "LLM-as-a-Judge" }}
        go={go}
      />
    </>
  );
}
