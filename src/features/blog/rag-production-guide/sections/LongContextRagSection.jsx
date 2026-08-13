import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { ComparisonBars } from "../components/ComparisonBars";

/* ── CHAPTER 52 — LONG-CONTEXT RAG ─────────────────────────
   Part VII · Advanced RAG · Advanced · 11 min · depends on Ch.19, Ch.20 */
export function LongContextRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="52" part="Part VII — Advanced RAG" difficulty="Advanced" time="11 min"
        depends={[{ id: "llm-response-generation", label: "LLM Response Generation" }, { id: "grounding", label: "Grounding" }]} go={go} color="#fb923c" />
      <h2 id="long-context-rag">Long-Context RAG</h2>

      <LearningGoalCard goals={[
        "Compare RAG against simply stuffing an entire corpus into a long-context model",
        "Weigh the actual cost, latency, and accuracy trade-offs, not just the theoretical capability",
        "Understand why the strongest production systems increasingly use both together",
      ]} />

      <p>
        Modern models can accept context windows large enough to hold entire small corpora directly. It's a fair question this book has left open since Chapter 3: if you can just paste everything in, why bother with retrieval at all? The honest answer is that long context didn't make RAG obsolete — it changed the trade-off, and mostly in ways that still favor retrieving.
      </p>

      <h3>Three axes, not one</h3>
      <p>
        <strong>Cost</strong>: a model call scales roughly with how many tokens it processes — pasting a whole corpus into every query costs dramatically more per request than retrieving a handful of relevant chunks first. <strong>Latency</strong>: processing more input tokens takes measurably longer, and that cost is paid on every single query, not once at index time the way retrieval's cost is. <strong>Accuracy</strong>: long-context models measurably perform worse at using information buried in the middle of a very long input than information near the start or end — the "lost in the middle" effect — which means stuffing more in doesn't reliably mean the model actually uses what matters.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <ComparisonBars
          title="Illustrative cost per query — retrieving 5 chunks vs. pasting a 200-page corpus"
          rows={[
            { label: "RAG (retrieve top-5 chunks)", value: 1, col: "#10b981" },
            { label: "Long-context (full corpus every query)", value: 40, col: "#ef4444" },
          ]}
          unit="× baseline cost"
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="cost_estimate.py"
        code={`def estimate_cost_per_query(tokens_per_query, price_per_1k_tokens):
    return (tokens_per_query / 1000) * price_per_1k_tokens

rag_cost = estimate_cost_per_query(tokens_per_query=2_000, price_per_1k_tokens=0.01)
long_context_cost = estimate_cost_per_query(tokens_per_query=80_000, price_per_1k_tokens=0.01)

print(rag_cost, long_context_cost)   # the gap compounds across every single query, forever`}
      />

      <p>
        None of this means long context is useless for RAG — quite the opposite. The strongest production pattern increasingly uses both together: retrieve to narrow a large corpus down to the genuinely relevant subset (keeping cost and latency sane, and avoiding the lost-in-the-middle effect on irrelevant material), then use a generous context window to hold more of that narrowed, relevant material than a tightly-budgeted prompt could otherwise afford.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: assuming a long-context model makes retrieval unnecessary in general. It removes retrieval's necessity for a genuinely small, static corpus that fits comfortably — it doesn't remove the cost, latency, or lost-in-the-middle accuracy costs of pasting in everything for every query at any real corpus scale.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why hasn't long-context eliminated the need for RAG?"</strong> Cost and latency both scale with how much gets processed per query, and pasting an entire corpus in every time is dramatically more expensive than retrieving a relevant slice first — on top of which, long-context models measurably underuse information buried in the middle of very long inputs, so more context doesn't reliably mean better use of it.
      </p>

      <Quiz
        question="Which dimension, besides accuracy, is a real advantage of RAG over stuffing a full corpus into a long context window?"
        options={["Cost and latency per query", "Vocabulary size", "The number of supported languages"]}
        correct={0}
        explain="Retrieving a narrow, relevant slice keeps per-query cost and latency low; processing an entire corpus on every request scales both dramatically worse, regardless of whether the model's accuracy on long inputs is otherwise fine."
      />

      <SummaryCard points={[
        "Long context changes RAG's trade-off, it doesn't eliminate it — cost and latency both scale with tokens processed per query.",
        "Long-context models measurably underuse information buried in the middle of very long inputs — more context isn't automatically better-used context.",
        "The strongest production pattern combines both: retrieve to narrow scope, then use a generous window to hold more of what was retrieved.",
      ]} />

      <p>
        Every technique covered so far in this book has been a *technique* — a specific move applied at a specific pipeline stage. This Part's final chapter is a discipline instead: deliberately designing everything that enters the context window, regardless of which technique filled it.
      </p>

      <ChapterPrevNext
        prev={{ id: "multi-hop-retrieval", title: "Multi-Hop Retrieval" }}
        next={{ id: "context-engineering", title: "Context Engineering" }}
        go={go}
      />
    </>
  );
}
