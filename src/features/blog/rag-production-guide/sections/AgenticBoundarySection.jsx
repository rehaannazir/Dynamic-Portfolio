import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { FanOutDiagram } from "../components/FanOutDiagram";

/* ── CHAPTER 86 — AGENTIC AI AND THE RETRIEVAL BOUNDARY ────
   Part XI · Future of RAG · Intermediate · 8 min · depends on Ch.47, Ch.53 */
export function AgenticBoundarySection({ go }) {
  return (
    <>
      <ChapterHeader num="86" part="Part XI — Future of RAG" difficulty="Intermediate" time="8 min"
        depends={[{ id: "agentic-rag", label: "Agentic RAG" }, { id: "context-engineering", label: "Context Engineering" }]} go={go} color="#818cf8" />
      <h2 id="agentic-boundary">Agentic AI and the Retrieval Boundary</h2>

      <LearningGoalCard goals={[
        "Trace the trajectory from retrieval as a fixed pipeline stage to retrieval as one tool among many",
        "Understand what this trend implies for RAG as a distinct architecture category",
        "Form your own view on where the retrieval/agent boundary is actually heading",
      ]} />

      <p>
        Part III built retrieval as a fixed, unconditional pipeline stage. Chapter 47 loosened that — retrieval as a tool call the model chooses to make. This closing chapter asks where that loosening trend actually goes: is "RAG" a distinct architecture, or a capability that dissolves into general-purpose agentic tool use?
      </p>

      <h3>Retrieval, shrinking to one tool among several</h3>
      <p>
        An agent with access to retrieval, code execution, web search, and other tools doesn't treat retrieval as special — it's one option the model reaches for when the situation calls for it, weighed against every other available action the same way. That's a genuinely different framing than this entire book has used, where retrieval was the organizing principle every other chapter served.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "General agent", sub: "chooses among available tools", col: "#818cf8" }}
          branches={[
            { label: "Retrieval", sub: "this book's entire subject", col: "#3b82f6" },
            { label: "Code execution", sub: "one tool among several", col: "#8b5cf6" },
            { label: "Other tools", sub: "web search, APIs, actions", col: "#f472b6" },
          ]}
          ariaLabel="A general-purpose agent treats retrieval as one tool among several available options — code execution, web search, other actions — rather than as the organizing architecture."
        />
      </Reveal>

      <Callout icon={X} color="#f59e0b">
        Common mistake: assuming more agent autonomy is strictly better. Chapter 66's security chapter already showed the cost side of that trade directly — every degree of freedom handed to a model is also a degree of freedom available to whatever attacker-influenced content it encounters. The trend toward agentic generality doesn't remove that trade-off; if anything, it widens it.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Do you think 'RAG' will remain a distinct architecture category, or will it fully dissolve into general agentic tool-use? Defend your view."</strong> There's no single correct answer here — a strong response takes a position and defends it with a specific mechanism: perhaps RAG stays distinct because retrieval-specific infrastructure (indexing, chunking, reranking) remains genuinely specialized regardless of how the model invokes it, or perhaps it dissolves because the model-facing interface converges toward "just another tool call" regardless of what's behind it.
      </p>

      <Quiz
        question="This chapter argues retrieval is becoming what, relative to a general agent's capabilities?"
        options={[
          "The single most important capability, above all others",
          "One tool among several, rather than the system's defining architecture",
          "Obsolete and no longer used",
        ]}
        correct={1}
        explain="The trend this chapter traces is retrieval's shift from being RAG's entire organizing principle to being one option a general-purpose agent weighs alongside code execution, web search, and other tools — a real shift in framing, not a claim that retrieval stops mattering."
      />

      <SummaryCard points={[
        "The trend traced across Part VII — routing, agentic loops, tool-calling — points toward retrieval becoming one tool among several, not a standalone architecture.",
        "Chapter 66's security trade-off doesn't disappear as agent autonomy grows — if anything, it widens.",
        "Whether 'RAG' remains distinct or dissolves into general agentic tool-use is a genuinely open question, worth forming your own view on.",
      ]}
      />

      <p>
        One last chapter, deliberately broader than any before it — a closing survey of open questions, not answers.
      </p>

      <ChapterPrevNext
        prev={{ id: "knowledge-graphs-future", title: "Knowledge Graphs: The Next Retrieval Substrate" }}
        next={{ id: "emerging-research", title: "Emerging Research" }}
        go={go}
      />
    </>
  );
}
