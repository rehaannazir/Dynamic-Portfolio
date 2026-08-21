import { TriangleAlert, X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { LoopDiagram } from "../components/LoopDiagram";

/* ── CHAPTER 81 — PROJECT: AGENTIC KNOWLEDGE ASSISTANT ─────
   Part X · End-to-End Projects · Expert · 16 min · depends on Ch.47, Ch.48, Ch.50
   Explicitly revisits Ch.66 Security — the most capable and most dangerous project. */
export function ProjectAgenticAssistantSection({ go }) {
  return (
    <>
      <ChapterHeader num="81" part="Part X — End-to-End Projects" difficulty="Expert" time="16 min"
        depends={[
          { id: "agentic-rag", label: "Agentic RAG" },
          { id: "corrective-rag", label: "Corrective RAG" },
          { id: "adaptive-rag", label: "Adaptive RAG" },
        ]} go={go} color="#818cf8" />
      <h2 id="project-agentic-assistant">Project: Agentic Knowledge Assistant</h2>

      <LearningGoalCard goals={[
        "Combine adaptive routing, agentic retrieval, and corrective self-checks into one assistant",
        "Recognize this project as the most capable and the most dangerous one in this book",
        "Know exactly what security review is non-negotiable before shipping it",
      ]} />

      <p>
        This assistant decides for itself when to retrieve, how many times, and whether to trust what it found — composing Chapter 50's routing, Chapter 47's agentic loop, and Chapter 48's grading and fallback into one system that fields a genuinely wide range of query complexity without a human pre-classifying each one.
      </p>

      <h3>Route, then loop, then verify</h3>
      <p>
        A query is classified first (Chapter 50): trivial questions skip retrieval, simple ones get a single pass, complex ones enter the full agentic loop. Inside that loop, each retrieval is graded (Chapter 48) before being trusted, with a rewrite-and-retry fallback on a low grade, and the whole loop is bounded by a hard iteration limit (Chapter 47) that is not optional.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <LoopDiagram
          steps={[
            { label: "Route by complexity", sub: "Ch.50", col: "#3b82f6" },
            { label: "Retrieve + grade", sub: "Ch.47-48", col: "#8b5cf6" },
            { label: "Answer or retry", sub: "graded low → rewrite", col: "#f472b6" },
          ]}
          loopLabel="grade too low, or model needs more"
          exitLabel="confident answer, or the hard iteration limit is hit"
          ariaLabel="Agentic knowledge assistant loop: route by complexity, retrieve and grade the result, then either answer or retry with a rewritten query, bounded by a hard iteration limit."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="agentic_assistant.py"
        code={`def assist(question, max_iterations=4):
    complexity = classifier.predict(question)                 # Ch.50
    if complexity == "trivial":
        return llm.generate(question)

    query, history = question, []
    for _ in range(max_iterations):                            # Ch.47 — never optional
        docs = retrieve(query)
        grade = grader_model.score_relevance(query, docs)       # Ch.48
        if grade >= 0.6:
            return llm.generate(build_prompt(question, docs))
        query = llm.generate(f"Rewrite for better results: {query}")
    return "I wasn't able to find a confident answer."`}
      />

      <Callout icon={TriangleAlert} color="#ef4444">
        Before shipping this specific project: revisit Chapter 66's threat model directly, not as background reading. Every degree of freedom this assistant has — deciding to retrieve again, acting on a rewritten query, looping based on graded content — is also a degree of freedom available to an attacker via indirect prompt injection in whatever it retrieves. This is the project in this book where that chapter is not optional.
      </Callout>

      <Callout icon={X} color="#f59e0b">
        Common mistake: shipping an agentic system's capability improvements without a corresponding security review, treating Chapter 66 as something already "covered" back in Part VIII rather than something to re-apply specifically to this project's expanded attack surface.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What security review would you insist on before shipping this specific project to production?"</strong> A re-application of Chapter 66's indirect prompt injection threat model, specifically against this project's retrieval-loop and query-rewriting behavior — checking whether content retrieved mid-loop could influence the next query or action the assistant takes, not just whether a single-pass answer could be misled.
      </p>

      <Quiz
        question="Which security concept from Chapter 66 applies with the most force to this project?"
        options={[
          "Rate limiting",
          "Indirect prompt injection risk, amplified by the model's ability to act on retrieved content",
          "HTTPS certificate validation",
        ]}
        correct={1}
        explain="This project gives the model the ability to retrieve again and act on what it finds, repeatedly — exactly the amplification Chapter 66 warned agentic RAG introduces over simple single-pass retrieval, making indirect prompt injection a first-order concern here, not a footnote."
      />

      <SummaryCard points={[
        "This project composes adaptive routing, agentic retrieval, and corrective grading into one assistant handling a wide range of query complexity.",
        "It's the most capable project in this book, and correspondingly the most dangerous — every added capability is also an added attack surface.",
        "Chapter 66's threat model isn't background reading here — it needs to be re-applied specifically to this project before shipping.",
      ]}
      />

      <p>
        Every project so far has been architecture. The last one is the business — turning any of these into a real, multi-customer product.
      </p>

      <ChapterPrevNext
        prev={{ id: "project-multi-document-rag", title: "Project: Multi-Document RAG" }}
        next={{ id: "project-production-saas", title: "Project: Production SaaS Architecture" }}
        go={go}
      />
    </>
  );
}
