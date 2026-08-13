import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { LoopDiagram } from "../components/LoopDiagram";

/* ── CHAPTER 49 — SELF-RAG ──────────────────────────────────
   Part VII · Advanced RAG · Expert · 11 min · depends on Ch.20, Ch.48 */
export function SelfRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="49" part="Part VII — Advanced RAG" difficulty="Expert" time="11 min"
        depends={[{ id: "grounding", label: "Grounding" }, { id: "corrective-rag", label: "Corrective RAG" }]} go={go} color="#fb923c" />
      <h2 id="self-rag">Self-RAG</h2>

      <LearningGoalCard goals={[
        "Understand Self-RAG's reflection-token concept: critiquing both retrieval and generation",
        "Distinguish the formal, trained Self-RAG framework from casual self-critique prompting",
        "See how self-critique can trigger either more retrieval or regeneration",
      ]} />

      <p>
        Chapter 48 graded what came back from retrieval. Self-RAG extends the same instinct one step further: grade what the model itself generated, not just what it was handed to generate from.
      </p>

      <h3>Reflection tokens</h3>
      <p>
        In its original formulation, Self-RAG is a model specifically trained to emit special <strong>reflection tokens</strong> alongside its normal output — tokens that mark whether retrieval was needed for this query at all, whether the retrieved passage was actually relevant, and whether the generated response is fully supported by that passage. Those tokens let the system make decisions a plain generation call can't: skip retrieval on questions that don't need it, flag when a passage didn't actually help, and trigger regeneration when the model's own output drifted from what its context supported.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <LoopDiagram
          steps={[
            { label: "Generate", sub: "produce a draft answer", col: "#3b82f6" },
            { label: "Self-critique", sub: "is this supported by context?", col: "#8b5cf6" },
            { label: "Retrieve or regenerate", sub: "if the critique says no", col: "#f472b6" },
          ]}
          loopLabel="critique flags unsupported or insufficient"
          exitLabel="the self-critique confirms the answer is grounded"
          ariaLabel="Self-RAG loop: generate a draft, self-critique whether it is supported by context, and either retrieve more or regenerate if not, exiting once the critique confirms the answer is grounded."
        />
      </Reveal>

      <p>
        A lighter, widely-used approximation doesn't require a specially trained model at all: prompt an ordinary model to critique its own draft answer against the retrieved context before finalizing it — "does every claim in this answer trace back to the provided context? If not, revise." This isn't the formal Self-RAG framework, and it's worth being precise about that distinction — the trained version's reflection tokens are learned signals with calibrated meaning; a prompted self-critique is a useful heuristic, not the same guarantee.
      </p>

      <CodeBlock
        execution="illustrative"
        filename="self_critique.py"
        note="a prompting approximation of Self-RAG's idea, not the trained reflection-token framework itself"
        code={`def generate_with_self_critique(question, context):
    draft = llm.generate(build_prompt(question, context))

    critique = llm.generate(
        f"Does every claim in this answer trace back to the context below? "
        f"Answer: {draft}\\n\\nContext: {context}\\n\\n"
        f"Respond SUPPORTED or UNSUPPORTED with a one-line reason."
    )

    if "UNSUPPORTED" in critique:
        return llm.generate(build_prompt(question, context) + f"\\n\\nRevise: {critique}")
    return draft`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: describing a prompted self-critique loop as "Self-RAG" without qualification. They share an idea — critique before finalizing — but the formal Self-RAG framework trains a model to emit calibrated reflection tokens; a prompted approximation is a reasonable, cheaper heuristic that doesn't carry the same guarantees.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What is a reflection token in the Self-RAG framework, conceptually?"</strong> A special output token a specifically trained model emits alongside its normal generation, marking judgments like whether retrieval was needed, whether a retrieved passage was relevant, and whether the final answer is supported by that passage — turning self-assessment into a learned, structured signal rather than a separate prompted step.
      </p>

      <Quiz
        question="Self-RAG's self-critique can trigger which actions?"
        options={["Only additional retrieval", "Only regeneration of the answer", "Additional retrieval, regeneration, or both"]}
        correct={2}
        explain="Self-RAG's reflection tokens can flag either an insufficient retrieval (triggering another search) or an unsupported generation (triggering regeneration) — the critique isn't limited to one corrective action."
      />

      <SummaryCard points={[
        "Self-RAG trains a model to emit reflection tokens judging retrieval necessity, passage relevance, and generation support.",
        "It extends CRAG's retrieval-grading instinct to the generated answer itself, not just the input to generation.",
        "A prompted self-critique loop approximates the idea cheaply, but isn't the same as the trained, calibrated framework — worth naming precisely.",
      ]} />

      <p>
        CRAG and Self-RAG both add a fixed extra step to every query. The next pattern makes the entire pipeline shape — not just one extra check — conditional on the query itself.
      </p>

      <ChapterPrevNext
        prev={{ id: "corrective-rag", title: "Corrective RAG" }}
        next={{ id: "adaptive-rag", title: "Adaptive RAG" }}
        go={go}
      />
    </>
  );
}
