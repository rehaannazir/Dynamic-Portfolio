import { Sparkles } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 83 — RETRIEVAL TRENDS ─────────────────────────
   Part XI · Future of RAG · Intermediate (cooldown) · 8 min · opens Part XI, depends on Ch.26, Ch.37
   Survey chapter — references rather than re-teaches Parts IV/VI. */
export function RetrievalTrendsSection({ go }) {
  return (
    <>
      <ChapterHeader num="83" part="Part XI — Future of RAG" difficulty="Intermediate" time="8 min"
        depends={[{ id: "hnsw", label: "HNSW" }, { id: "hybrid-search", label: "Hybrid Search" }]} go={go} color="#818cf8" />
      <h2 id="retrieval-trends">Retrieval Trends</h2>

      <LearningGoalCard goals={[
        "Survey where retrieval research is heading, beyond the current-state toolkit this book covered",
        "Understand learned sparse retrieval as a middle ground between BM25 and dense embeddings",
        "Hold these ideas as genuinely open research, not settled practice",
      ]} />

      <p>
        Eighty-two chapters in, you have the current, production-ready state of the art. Retrieval research hasn't stopped moving, and this closing Part is a deliberately lighter survey of where it's heading — read for orientation, not for new techniques to implement tomorrow.
      </p>

      <h3>Beyond BM25 and dense embeddings</h3>
      <p>
        <strong>Learned sparse retrieval</strong> sits between Chapter 1's lexical lineage and Chapter 6's dense embeddings — models trained to produce sparse, interpretable term-weight vectors rather than dense ones, aiming for BM25's efficiency and interpretability with a learned model's semantic awareness. <strong>Retrieval-aware pretraining</strong> goes further upstream: training a language model from the start with retrieval baked into its objective, rather than bolting retrieval onto a model trained purely for generation.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FlowDiagram
          steps={[
            { label: "BM25", sub: "Ch.1, lexical", col: "#64748b" },
            { label: "Dense embeddings", sub: "Ch.6-45, this book's core", col: "#3b82f6" },
            { label: "Learned sparse", sub: "active research", col: "#8b5cf6" },
            { label: "Retrieval-aware pretraining", sub: "active research", col: "#f472b6" },
          ]}
          caption="Not a replacement sequence — a widening toolkit, with the rightmost two genuinely unsettled."
        />
      </Reveal>

      <Callout icon={Sparkles} color="#3b82f6">
        This chapter, and the four after it, describe active research directions — not production techniques with the maturity of what Parts IV through IX covered. Treat them as things to watch, not things to implement based on this summary alone.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's one retrieval research direction you'd watch that could change how production RAG systems are built in the next few years?"</strong> A strong answer names something specific — learned sparse retrieval closing the gap between lexical efficiency and semantic awareness, for instance — and is honest about its maturity: interesting and active, not yet a default choice the way HNSW or cosine similarity are.
      </p>

      <Quiz
        question="Is this chapter describing settled production practice or an active research direction?"
        options={["Settled production practice, like Chapter 26's HNSW", "An active research direction, not yet production-standard"]}
        correct={1}
        explain="Everything in this Part is framed deliberately as open and evolving — distinct from the production-ready techniques covered from Part IV onward, which have years of real deployment behind them."
      />

      <SummaryCard points={[
        "Learned sparse retrieval aims for BM25's efficiency with a learned model's semantic awareness — a genuine middle ground, still maturing.",
        "Retrieval-aware pretraining bakes retrieval into a model's training objective from the start, rather than bolting it on afterward.",
        "This Part surveys open research, deliberately distinct in maturity from the production techniques the rest of this book covered.",
      ]}
      />

      <p>
        Retrieval isn't the only thing evolving — how systems remember across interactions, not just within one query, is its own emerging area.
      </p>

      <ChapterPrevNext
        prev={{ id: "project-production-saas", title: "Project: Production SaaS Architecture" }}
        next={{ id: "memory-systems", title: "Memory Systems" }}
        go={go}
      />
    </>
  );
}
