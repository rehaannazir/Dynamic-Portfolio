import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 77 — PROJECT: PDF CHATBOT ─────────────────────
   Part X · End-to-End Projects · Expert (synthesis) · 14 min · opens Part X, depends on Ch.20
   Draws on Part III only, deliberately — the floor, not the ceiling. */
export function ProjectPdfChatbotSection({ go }) {
  return (
    <>
      <ChapterHeader num="77" part="Part X — End-to-End Projects" difficulty="Expert" time="14 min"
        depends={[{ id: "grounding", label: "Grounding" }]} go={go} color="#818cf8" />
      <h2 id="project-pdf-chatbot">Project: PDF Chatbot</h2>

      <LearningGoalCard goals={[
        "Assemble Part III's core pipeline into the simplest complete, real project in this book",
        "Draw the line between what this project needs and what it deliberately doesn't",
        "Recognize the signals that tell you when this floor is no longer enough",
      ]} />

      <p>
        Ten Parts of technique are worth nothing if you can't tell when a simple version is the right answer. This project is the floor: a chatbot that answers questions over a folder of PDFs, using nothing but Part III's core pipeline — no reranking, no query rewriting, no agentic loop. Restraint is the actual skill being demonstrated here.
      </p>

      <h3>The whole thing, in one shape</h3>
      <p>
        Documents (Ch.13) get cleaned and chunked (Ch.14), embedded (Ch.15) and stored (Ch.16). A query gets embedded with the same model, retrieved (Ch.17), assembled into a grounded prompt (Ch.18), and answered (Ch.19-20). That's the entire project. No Part VI or VII technique is missing by oversight — they're missing because a small, static folder of PDFs doesn't have the retrieval-precision or multi-step-reasoning problems those techniques exist to solve.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FlowDiagram
          steps={[
            { label: "PDFs", sub: "Ch.13-16, offline", col: "#3b82f6" },
            { label: "Chunk + embed + store", sub: "once", col: "#8b5cf6" },
            { label: "Retrieve + prompt", sub: "Ch.17-18, per query", col: "#f472b6" },
            { label: "Generate", sub: "Ch.19-20", col: "#10b981" },
          ]}
          caption="This project's entire architecture — a direct instance of the pipeline Part III already built."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="pdf_chatbot.py"
        note="the project's actual code is Chapters 13-20's functions, called in sequence — nothing new"
        code={`def build_index(pdf_folder):
    for path in glob(f"{pdf_folder}/*.pdf"):
        text = load_and_clean(path)          # Ch.13
        for chunk in fixed_size_chunks(text): # Ch.14
            vector_store.upsert(embed(chunk), metadata={"source": path})  # Ch.15-16

def ask(question):
    return rag_answer(question)   # Ch.20's assembled pipeline function, unmodified`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: over-engineering this project with Part VI or VII techniques it doesn't need, because they're available. A folder of a few dozen PDFs rarely has a retrieval-precision problem severe enough to justify reranking's added latency, or a query complex enough to need multi-hop reasoning — adding them here is complexity with no corresponding benefit.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What would make you decide this simple architecture is no longer sufficient?"</strong> Growing corpus size where retrieval precision visibly degrades, queries that need synthesis across multiple documents rather than a single passage, or a need for citations and access control that this project's flat, ungated design doesn't provide — each of those is a specific, later chapter's problem, not a reason to add complexity preemptively here.
      </p>

      <Quiz
        question="Which Parts of this book does the PDF chatbot project draw on?"
        options={["Part III only", "Parts III, VI, and VII combined", "Every Part in this book"]}
        correct={0}
        explain="This project is deliberately scoped to Part III's core pipeline alone — the point is proving that pipeline works end to end on a real, if simple, use case, and modeling restraint about when more machinery is actually warranted."
      />

      <SummaryCard points={[
        "This project is a direct, unmodified instance of Part III's pipeline — no new techniques, on purpose.",
        "Restraint is the skill on display: recognizing when a simple architecture is sufficient, not defaulting to complexity because it's available.",
        "Everything after this project is about handling more scale, precision, or reasoning complexity than this one can.",
      ]}
      />

      <p>
        Real organizations don't have one folder of PDFs — they have knowledge scattered across wikis, tickets, and dozens of formats, behind permissions that actually matter. That's a different, harder project.
      </p>

      <ChapterPrevNext
        prev={{ id: "human-evaluation", title: "Human Evaluation" }}
        next={{ id: "project-enterprise-knowledge-base", title: "Project: Enterprise Knowledge Base" }}
        go={go}
      />
    </>
  );
}
