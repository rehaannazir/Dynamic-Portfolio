import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { KeyTakeaways } from "../components/KeyTakeaways";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { ContextBudgetDiagram } from "../components/ContextBudgetDiagram";

/* ── CHAPTER 53 — CONTEXT ENGINEERING ──────────────────────
   Part VII · Advanced RAG · Expert · 11 min · synthesis chapter, depends on all of Part VII
   Closes Part VII: KeyTakeaways + Part-boundary Quiz checkpoint, same pattern as Ch.20. */
export function ContextEngineeringSection({ go }) {
  return (
    <>
      <ChapterHeader num="53" part="Part VII — Advanced RAG" difficulty="Expert" time="11 min"
        depends={[{ id: "long-context-rag", label: "Long-Context RAG" }]} go={go} color="#fb923c" />
      <h2 id="context-engineering">Context Engineering</h2>

      <LearningGoalCard goals={[
        "Synthesize every Part VII technique as one underlying discipline: deliberately curating what enters the context window",
        "Treat the context window as a fixed budget divided on purpose, not filled first-come-first-served",
        "Recall, from memory, the escalating retrieval strategies covered across this Part",
      ]} />

      <p>
        Every technique from GraphRAG through Long-Context RAG has been a different move — a different lever pulled at a different pipeline stage. Underneath all of them is one discipline this chapter finally names directly: <strong>context engineering</strong> — being deliberate about everything that enters the model's context window, not just which retrieval technique produced it.
      </p>

      <h3>A budget, not a dumping ground</h3>
      <p>
        A context window isn't a bucket you fill until it's full — it's a fixed budget competing sources have to share: system instructions, retrieved chunks, conversation history (for multi-turn systems), tool outputs (for agentic ones), and the user's actual question. Context engineering is deciding, on purpose, how much of that budget each source gets, and in what order — because Chapter 11's "lost in the middle" effect means <em>where</em> something sits in the window matters almost as much as whether it's there at all.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <ContextBudgetDiagram />
      </Reveal>

      <p>
        This reframes every earlier chapter in this Part as an answer to the same underlying question: is this technique worth its share of the budget for this specific query? Reranking (Part VI) earns its slot by improving what fills the "retrieved context" region. Context compression (Part VI) directly shrinks that region's footprint. Adaptive RAG (Ch.50) decides whether the "tool output" and "retrieved context" regions are needed at all. None of it is really about retrieval in isolation — it's about what ends up in front of the model when it finally generates, which is the one thing every technique in this book ultimately serves.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: treating "add another Part VI or VII technique" as inherently an improvement, without asking what the context budget can actually afford. More retrieved context, more tool calls, and more self-critique passes all compete for the same fixed window and the same latency budget — the discipline is choosing what earns its place, not accumulating every available technique.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What is 'context engineering' as a discipline, and how is it broader than 'prompt engineering'?"</strong> Prompt engineering is about how instructions are phrased. Context engineering is about the entire composition of what enters the model's context window — what sources get included, how much of the budget each gets, and in what order — treating the window itself as a designed artifact rather than a container for whatever a pipeline happened to produce.
      </p>

      <Quiz
        question="List, in order, the escalating retrieval strategies this Part covered, from simplest addition to most structurally different."
        options={[
          "Reranking → GraphRAG → Adaptive RAG → Self-RAG",
          "Adaptive routing → Corrective (grade + fallback) → Self-RAG (self-critique) → Agentic (model-controlled) → Multi-hop (sequential) → GraphRAG (structural alternative)",
          "Long-Context RAG → Cross-Encoders → Chunking → Embeddings",
        ]}
        correct={1}
        explain="Part VII builds in escalating structural distance from a single retrieval pass: routing decides whether to use extra machinery at all, CRAG and Self-RAG add self-checks, agentic RAG hands control to the model, multi-hop chains dependent retrievals, and GraphRAG replaces vector similarity with an entirely different retrieval substrate."
      />

      <KeyTakeaways go={go} part="Part VII" items={[
        { id: "graphrag", text: "GraphRAG (Ch.46): a structural alternative to vector similarity — retrieval by traversing explicit relationships, not nearest-neighbor distance." },
        { id: "agentic-rag", text: "Agentic RAG (Ch.47): retrieval becomes a tool call the model decides to make — more capable, and unbounded without a hard stopping condition." },
        { id: "corrective-rag", text: "Corrective RAG (Ch.48): grade retrieved documents before trusting them, and fall back — rewrite, broaden, or go external — on a low grade." },
        { id: "self-rag", text: "Self-RAG (Ch.49): extends grading to the generated answer itself, via trained reflection tokens or a prompted approximation." },
        { id: "adaptive-rag", text: "Adaptive RAG (Ch.50): route each query to the cheapest pipeline shape that can actually answer it, based on real complexity, not surface length." },
        { id: "multi-hop-retrieval", text: "Multi-Hop Retrieval (Ch.51): chain retrievals where each hop's result shapes the next hop's query — for questions no single pass can resolve." },
        { id: "long-context-rag", text: "Long-Context RAG (Ch.52): long context changes RAG's cost/latency/accuracy trade-off, it doesn't eliminate the case for retrieving." },
      ]} />

      <SummaryCard points={[
        "Every Part VII technique is really one idea in different clothes: be deliberate about what enters the context window, because the model is only as good as what it's given.",
        "The context window is a fixed, shared budget — system instructions, retrieved context, history, tool output, and the question all compete for it.",
        "The discipline is choosing what earns its share of that budget for a given query, not accumulating every available technique by default.",
      ]} />

      <p>
        Every technique through this chapter has been evaluated on "does it work" by intuition and worked examples. Part IX makes that judgment rigorous — precision, recall, faithfulness, and the rest of the metrics that let you actually measure whether a RAG system is good, rather than just feel like it is. First, though, Part VIII: none of this matters if the system it's built into can't survive contact with real users, real scale, and real attackers.
      </p>

      <ChapterPrevNext
        prev={{ id: "long-context-rag", title: "Long-Context RAG" }}
        next={{ id: "fastapi-for-rag", title: "FastAPI for RAG Services" }}
        go={go}
      />
    </>
  );
}
