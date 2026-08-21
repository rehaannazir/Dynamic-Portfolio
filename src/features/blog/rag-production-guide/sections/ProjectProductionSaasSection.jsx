import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { KeyTakeaways } from "../components/KeyTakeaways";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { SaasArchitectureDiagram } from "../components/SaasArchitectureDiagram";

/* ── CHAPTER 82 — PROJECT: PRODUCTION SAAS ARCHITECTURE ────
   Part X · End-to-End Projects · Expert · 17 min · depends on Ch.67, Ch.76, Part VIII entire
   Closes Part X (Ch.77-82): KeyTakeaways + Part-boundary Quiz checkpoint. */
export function ProjectProductionSaasSection({ go }) {
  return (
    <>
      <ChapterHeader num="82" part="Part X — End-to-End Projects" difficulty="Expert" time="17 min"
        depends={[
          { id: "multi-tenant-systems", label: "Multi-Tenant Systems" },
          { id: "human-evaluation", label: "Human Evaluation" },
        ]} go={go} color="#818cf8" />
      <h2 id="project-production-saas">Project: Production SaaS Architecture</h2>

      <LearningGoalCard goals={[
        "Assemble every layer from Parts III, VI-IX into one multi-tenant, production-grade system",
        "Use this architecture as a real pre-launch checklist, not just a diagram",
        "See this book's 87 chapters as one buildable system, not 87 independent topics",
      ]} />

      <p>
        Five projects built a chatbot, a knowledge base, a research assistant, a cross-document synthesizer, and an agentic assistant. This one is the business version of all of them at once: a multi-tenant product other companies pay to use, which means every Part VIII chapter stops being infrastructure theory and becomes launch-blocking work.
      </p>

      <h3>Every layer, together</h3>
      <p>
        Ingestion (Part III) feeds a permission-aware, multi-tenant vector store (Chapter 67) shared across the whole system. Serving runs on async FastAPI (Chapter 54, 57) with real tenant routing. Retrieval uses whichever Part VI/VII techniques a given tenant's query complexity actually justifies — not everything, all the time, per Chapter 50's adaptive framing. Every request is traced and logged (Chapters 61-62), every deploy passes an eval gate (Chapter 63) before reaching a paying customer.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <SaasArchitectureDiagram />
      </Reveal>

      <Callout icon={X} color="#f59e0b">
        Common mistake: launching a multi-tenant product without walking through Chapter 67 (tenant isolation) and Chapter 66 (security) as an explicit pre-launch checklist, treating them as background reading completed weeks earlier instead of a final review against this specific system before real customer data touches it.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Walk through the full architecture of a production, multi-tenant RAG SaaS product, citing which chapter each component's design decision came from."</strong> Ingestion and chunking (Ch.13-16) feed a shared, permission-filtered vector store (Ch.67); an async FastAPI layer (Ch.54, 57) handles serving with tenant-scoped auth; retrieval composes hybrid search, reranking, and agentic techniques selectively per Chapter 50's routing; observability (Ch.60-62) and an eval-gated CI pipeline (Ch.63) round out what makes it operable, not just functional.
      </p>

      <Quiz
        question="This capstone project touches components from how many of the book's Parts?"
        options={["Just Part X", "Two — Part III and Part VIII", "Most of them — III, V, VI, VII, VIII, and IX all contribute something"]}
        correct={2}
        explain="This is deliberately the payoff chapter: ingestion from Part III, storage choices informed by Part V, selective retrieval technique from Parts VI-VII, the entire operational layer from Part VIII, and the evaluation discipline from Part IX all show up in one system — proof the book's chapters were never independent trivia."
      />

      <KeyTakeaways go={go} part="Part X" items={[
        { id: "project-pdf-chatbot", text: "PDF Chatbot (Ch.77): the floor — Part III's pipeline alone, and the discipline of not over-building it." },
        { id: "project-enterprise-knowledge-base", text: "Enterprise Knowledge Base (Ch.78): multi-source ingestion with permissions enforced structurally, not bolted on." },
        { id: "project-research-assistant", text: "AI Research Assistant (Ch.79): query expansion, reranking, and multi-hop retrieval composed together." },
        { id: "project-multi-document-rag", text: "Multi-Document RAG (Ch.80): per-document retrieval plus a deliberately wide context window for synthesis." },
        { id: "project-agentic-assistant", text: "Agentic Knowledge Assistant (Ch.81): the most capable and most dangerous project — security review is not optional." },
      ]} />

      <SummaryCard points={[
        "A production SaaS architecture is every earlier project's techniques, applied together under one multi-tenant, observable, eval-gated system.",
        "Chapters 66 and 67 function as a real pre-launch checklist here, not background reading — the stakes are genuinely higher with paying customers.",
        "This project is proof the book's 87 chapters were one buildable architecture from the start, not 87 independent topics.",
      ]}
      />

      <p>
        That closes Part X — you've now built the state of the art as it exists today, from a toy script to a multi-tenant product. The final Part looks at where all of this is headed next.
      </p>

      <ChapterPrevNext
        prev={{ id: "project-agentic-assistant", title: "Project: Agentic Knowledge Assistant" }}
        next={{ id: "retrieval-trends", title: "Retrieval Trends" }}
        go={go}
      />
    </>
  );
}
