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

/* ── CHAPTER 80 — PROJECT: MULTI-DOCUMENT RAG ──────────────
   Part X · End-to-End Projects · Expert · 15 min · depends on Ch.41, Ch.42, Ch.52 */
export function ProjectMultiDocumentRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="80" part="Part X — End-to-End Projects" difficulty="Expert" time="15 min"
        depends={[
          { id: "parent-document-retrieval", label: "Parent Document Retrieval" },
          { id: "multi-vector-retrieval", label: "Multi-Vector Retrieval" },
          { id: "long-context-rag", label: "Long-Context RAG" },
        ]} go={go} color="#818cf8" />
      <h2 id="project-multi-document-rag">Project: Multi-Document RAG</h2>

      <LearningGoalCard goals={[
        "Build a system that synthesizes an answer across multiple large source documents at once",
        "Keep both chunk-level precision and document-level context alive simultaneously",
        "Decide when a wider context window helps versus when it just adds cost",
      ]} />

      <p>
        Every project so far answers from one relevant passage. This one is structurally different: "how does the liability clause in Contract A compare to Contract B?" requires synthesis <em>across</em> sources, not depth within one. That's a genuinely different retrieval problem than anything the previous three projects needed.
      </p>

      <h3>Both levels of context, at once</h3>
      <p>
        Each document gets indexed with parent-child structure (Chapter 41) — small chunks for precise per-document search — and multiple representations (Chapter 42), including a per-document summary vector, so a query can match at the document level as well as the passage level. When a question spans several documents, retrieval pulls relevant material from <em>each</em> one independently, and a generously-sized context window (Chapter 52) — justified here specifically, because the corpus per query is small and known, not the whole index — holds enough of each document's context for the model to genuinely compare across them.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "Cross-document query", sub: "\"compare Contract A and B\"", col: "#818cf8" }}
          branches={[
            { label: "Retrieve from A", sub: "parent chunks, Ch.41", col: "#3b82f6" },
            { label: "Retrieve from B", sub: "parent chunks, Ch.41", col: "#8b5cf6" },
            { label: "Synthesize", sub: "long context, Ch.52", col: "#10b981" },
          ]}
          ariaLabel="A cross-document query retrieves parent-level chunks independently from Document A and Document B, then synthesizes an answer across both using a generous context window."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="multi_doc_rag.py"
        code={`def cross_document_answer(question, doc_ids):
    per_doc_context = {}
    for doc_id in doc_ids:
        hits = vector_store.query(embed(question), filter={"doc_id": doc_id}, top_k=5)
        parent_ids = {h.metadata["parent_id"] for h in hits}          # Ch.41
        per_doc_context[doc_id] = [parent_store.get(pid) for pid in parent_ids]

    combined = "\\n\\n".join(f"--- {d} ---\\n" + "\\n".join(c) for d, c in per_doc_context.items())
    return llm.generate(build_prompt(question, [combined]))   # Ch.52 — a wider window, deliberately`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: treating "multi-document" as just "a bigger single-document pipeline." Synthesis across sources needs retrieval to run per-document (so no single document's chunks crowd out another's), then a context window wide enough to hold each document's relevant material side by side — depth-within-one-source techniques alone don't solve this.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's structurally different about answering a question that requires synthesizing across five documents versus finding an answer within one?"</strong> Single-document retrieval optimizes for finding the one best-matching passage. Cross-document synthesis needs retrieval to run independently per document — so each source gets fair representation instead of the most similar one dominating results — and then needs enough context budget to hold material from every source at once for genuine comparison.
      </p>

      <Quiz
        question="Which two Part VI techniques from this project help preserve document-level context that pure small-chunk retrieval would lose?"
        options={[
          "Hybrid search and metadata filtering",
          "Parent document retrieval and multi-vector retrieval",
          "Context compression and re-ranking",
        ]}
        correct={1}
        explain="Parent document retrieval (Ch.41) keeps small chunks precise while returning larger context on a hit; multi-vector retrieval (Ch.42) adds document-level summary representations so a query can match at the right granularity for cross-document questions."
      />

      <SummaryCard points={[
        "Cross-document synthesis is structurally different from single-document retrieval — it needs per-document retrieval, not one global top-k.",
        "Parent retrieval and multi-vector indexing preserve document-level context that pure small-chunk search would lose.",
        "A wider context window is justified here because the per-query corpus is small and known, unlike stuffing an entire index.",
      ]}
      />

      <p>
        Every project so far follows a fixed retrieval plan decided in advance. The next one hands real decision-making to the system itself.
      </p>

      <ChapterPrevNext
        prev={{ id: "project-research-assistant", title: "Project: AI Research Assistant" }}
        next={{ id: "project-agentic-assistant", title: "Project: Agentic Knowledge Assistant" }}
        go={go}
      />
    </>
  );
}
