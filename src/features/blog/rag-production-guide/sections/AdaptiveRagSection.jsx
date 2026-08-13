import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FanOutDiagram } from "../components/FanOutDiagram";

/* ── CHAPTER 50 — ADAPTIVE RAG ──────────────────────────────
   Part VII · Advanced RAG · Advanced · 10 min · depends on Ch.47, Ch.48, Ch.49 */
export function AdaptiveRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="50" part="Part VII — Advanced RAG" difficulty="Advanced" time="10 min"
        depends={[
          { id: "agentic-rag", label: "Agentic RAG" },
          { id: "corrective-rag", label: "Corrective RAG" },
          { id: "self-rag", label: "Self-RAG" },
        ]} go={go} color="#fb923c" />
      <h2 id="adaptive-rag">Adaptive RAG</h2>

      <LearningGoalCard goals={[
        "Understand query-complexity routing as the cost/quality lever every earlier Part VII technique becomes when applied selectively",
        "Build a classifier that routes a query to one of several pipeline shapes",
        "Recognize why routing on surface features misroutes real queries",
      ]} />

      <p>
        Chapters 47 through 49 each add real capability at a real cost — an agentic loop, a grading pass, a self-critique step. None of them are free, and not every query needs any of them. Adaptive RAG's idea is simple: classify the query first, and route it to the cheapest pipeline shape that can actually answer it.
      </p>

      <h3>Three shapes, one router</h3>
      <p>
        A simple factual question the model already knows confidently might skip retrieval entirely. A straightforward lookup gets Part III's standard single-pass pipeline. A genuinely complex, multi-part, or ambiguous question gets routed to the full agentic machinery from Chapter 47 onward. The router — usually a small, cheap classifier or a lightweight LLM call — makes this decision once, up front, so the expensive path only runs on the queries that actually need it.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "Incoming query", sub: "classified by complexity", col: "#fb923c" }}
          branches={[
            { label: "No retrieval", sub: "model answers directly", col: "#10b981" },
            { label: "Simple RAG", sub: "Part III's single-pass pipeline", col: "#3b82f6" },
            { label: "Agentic RAG", sub: "Ch.47-49's full machinery", col: "#f472b6" },
          ]}
          ariaLabel="A query classifier routes each incoming query to one of three pipeline shapes: no retrieval, simple single-pass RAG, or the full agentic pipeline, based on the query's classified complexity."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="adaptive_router.py"
        code={`def route(query):
    complexity = classifier.predict(query)   # cheap model, fast

    if complexity == "trivial":
        return llm.generate(query)                    # no retrieval at all
    elif complexity == "simple":
        return simple_rag_answer(query)                # Part III's standard pipeline
    else:
        return agentic_answer(query)                    # Ch.47's full loop, only when justified`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: routing on a surface proxy like query length or word count instead of actual complexity signals. A short question can be genuinely hard ("what changed between these two contract versions?"), and a long one can be trivial — the router needs to classify what the query is actually asking, not how many words it took to ask it.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why would you route some queries away from retrieval entirely?"</strong> Retrieval, even a single fast pass, adds latency and cost that's wasted on a question the model can already answer confidently and correctly from its own general knowledge — routing those away entirely is a pure efficiency gain with no accuracy cost, as long as the classifier reliably identifies which queries actually qualify.
      </p>

      <Quiz
        question="Adaptive RAG's core idea is choosing the retrieval strategy based on what?"
        options={["The time of day the query arrives", "The classified complexity of the incoming query", "The size of the vector database"]}
        correct={1}
        explain="A router classifies each query's complexity up front and directs it to the cheapest pipeline shape — none, simple, or fully agentic — that can actually handle it, rather than running every query through the same fixed, expensive path."
      />

      <SummaryCard points={[
        "Adaptive RAG routes each query to the cheapest pipeline shape that can handle it — no retrieval, simple RAG, or the full agentic loop.",
        "It turns every earlier Part VII technique into something applied selectively, not universally, on a per-query cost/quality trade-off.",
        "Routing must classify actual query complexity, not surface proxies like length — those misroute real queries in both directions.",
      ]} />

      <p>
        Routing handles how <em>much</em> machinery a query needs. The next chapter handles a case where one retrieval pass, however well-executed, structurally cannot be enough — no matter how it's routed.
      </p>

      <ChapterPrevNext
        prev={{ id: "self-rag", title: "Self-RAG" }}
        next={{ id: "multi-hop-retrieval", title: "Multi-Hop Retrieval" }}
        go={go}
      />
    </>
  );
}
