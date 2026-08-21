import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { FanOutDiagram } from "../components/FanOutDiagram";

/* ── CHAPTER 85 — KNOWLEDGE GRAPHS: THE NEXT RETRIEVAL SUBSTRATE
   Part XI · Future of RAG · Intermediate · 9 min · depends on Ch.46 (explicitly contrasted)
   NOT a repeat of Ch.46's GraphRAG technique — this is the broader trend it's part of. */
export function KnowledgeGraphsFutureSection({ go }) {
  return (
    <>
      <ChapterHeader num="85" part="Part XI — Future of RAG" difficulty="Intermediate" time="9 min"
        depends={[{ id: "graphrag", label: "GraphRAG" }]} go={go} color="#818cf8" />
      <h2 id="knowledge-graphs-future">Knowledge Graphs: The Next Retrieval Substrate</h2>

      <LearningGoalCard goals={[
        "Distinguish this chapter's trend framing from Chapter 46's GraphRAG technique specifically",
        "Understand graph-vector fusion as an active research direction, not a settled architecture",
        "See GraphRAG as one implementation of a bigger industry bet, not the whole story",
      ]} />

      <p>
        Chapter 46 covered GraphRAG as a specific, implementable technique: extract entities and relationships, build a graph, summarize communities, retrieve by traversal. This chapter is deliberately not that again — it's the broader bet the field is making, of which GraphRAG is one current implementation, not the final word.
      </p>

      <h3>Structured and dense, together</h3>
      <p>
        The active research direction isn't "graphs instead of vectors" — it's <strong>graph-vector fusion</strong>: systems that traverse explicit relationships <em>and</em> search dense embeddings in the same retrieval step, using each where it's strongest. Enterprise knowledge-graph ecosystems — ontologies, ownership hierarchies, compliance relationships already maintained for other reasons — are increasingly being treated as a retrieval substrate in their own right, not just an ingredient for a from-scratch GraphRAG build.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "Graph-vector fusion", sub: "active research direction", col: "#818cf8" }}
          branches={[
            { label: "Graph traversal", sub: "explicit relationships, Ch.46", col: "#3b82f6" },
            { label: "Dense retrieval", sub: "embeddings, Part II-III", col: "#8b5cf6" },
            { label: "Existing enterprise KGs", sub: "ontologies, not built from scratch", col: "#f472b6" },
          ]}
          ariaLabel="Graph-vector fusion research combines explicit graph traversal, dense embedding retrieval, and existing enterprise knowledge graphs as a shared substrate, rather than treating any one as the complete answer."
        />
      </Reveal>

      <Callout icon={X} color="#f59e0b">
        Common mistake: reading this chapter as "GraphRAG again." It isn't — Chapter 46 covered a current, implementable technique; this chapter is about where that broader idea is heading, and it's genuinely less settled than what Chapter 46 described.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How does this chapter's framing of knowledge graphs differ from Chapter 46's GraphRAG technique?"</strong> Chapter 46 is a specific, implementable pipeline — extraction, graph construction, community summarization, traversal-based retrieval. This chapter is about the broader research bet that structured relationships and dense embeddings are complementary retrieval substrates worth fusing, not competing choices — a direction GraphRAG is one current instance of, not the complete picture.
      </p>

      <Quiz
        question="Is this chapter about a current production technique or an emerging research direction building on one?"
        options={["A current production technique, identical to Chapter 46", "An emerging research direction, building on the technique Chapter 46 already covered"]}
        correct={1}
        explain="This chapter deliberately frames graph-vector fusion and enterprise-knowledge-graph-as-substrate as active, less-settled research directions — distinct from Chapter 46's already-implementable GraphRAG technique."
      />

      <SummaryCard points={[
        "The active research direction is graph-vector fusion — traversing relationships and searching embeddings together, not choosing one.",
        "Existing enterprise knowledge graphs are increasingly treated as a retrieval substrate in their own right, not just GraphRAG raw material.",
        "GraphRAG (Ch.46) is one current implementation of this bigger bet, not its final or complete form.",
      ]}
      />

      <p>
        Nearly every advanced technique in Part VII assumed a human-designed pipeline deciding when to retrieve. Agentic AI is pushing that decision further into the model itself — worth tracing where that boundary is actually headed.
      </p>

      <ChapterPrevNext
        prev={{ id: "memory-systems", title: "Memory Systems" }}
        next={{ id: "agentic-boundary", title: "Agentic AI and the Retrieval Boundary" }}
        go={go}
      />
    </>
  );
}
