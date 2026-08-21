import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { LoopDiagram } from "../components/LoopDiagram";

/* ── CHAPTER 79 — PROJECT: AI RESEARCH ASSISTANT ───────────
   Part X · End-to-End Projects · Expert · 15 min · depends on Ch.40, Ch.44, Ch.51 */
export function ProjectResearchAssistantSection({ go }) {
  return (
    <>
      <ChapterHeader num="79" part="Part X — End-to-End Projects" difficulty="Expert" time="15 min"
        depends={[
          { id: "hyde", label: "HyDE" },
          { id: "reranking", label: "Re-ranking" },
          { id: "multi-hop-retrieval", label: "Multi-Hop Retrieval" },
        ]} go={go} color="#818cf8" />
      <h2 id="project-research-assistant">Project: AI Research Assistant</h2>

      <LearningGoalCard goals={[
        "Compose query expansion, reranking, and multi-hop retrieval into one working tool",
        "Decide when a query needs multi-hop reasoning versus a single well-reranked pass",
        "Recognize that these Part VI/VII techniques are meant to be combined, not chosen between",
      ]} />

      <p>
        The knowledge base answers questions about what's already known. A research assistant needs to actively dig — chasing down a chain of facts, not just retrieving one good passage. This project shows Part VI and VII's techniques aren't independent alternatives you pick one of; the best research architectures compose several of them deliberately.
      </p>

      <h3>Expand, retrieve, rerank, and hop when needed</h3>
      <p>
        A query first gets a HyDE-style expansion (Chapter 40) to improve the initial retrieval pass. Results get reranked (Chapter 44) before anything reaches the model. If the question turns out to need a fact that depends on another fact — Chapter 51's multi-hop shape — the assistant loops, forming its next sub-query from what it just learned, reranking again at each hop.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <LoopDiagram
          steps={[
            { label: "Expand + retrieve", sub: "HyDE, Ch.40", col: "#3b82f6" },
            { label: "Rerank", sub: "Ch.44", col: "#8b5cf6" },
            { label: "Enough to answer?", sub: "check before another hop", col: "#f472b6" },
          ]}
          loopLabel="needs another hop, Ch.51"
          exitLabel="the chain of reranked facts answers the original question"
          ariaLabel="Research assistant loop: expand and retrieve with HyDE, rerank the results, check whether that's enough to answer, looping into another hop if not."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="research_assistant.py"
        code={`def research(question, max_hops=3):
    facts, current_query = [], question
    for _ in range(max_hops):
        hyde_vector = embed(llm.generate(f"Write a plausible answer to: {current_query}"))  # Ch.40
        candidates = vector_store.query(hyde_vector, top_k=20)
        top = reranker.rerank(current_query, candidates)[:5]                                  # Ch.44

        fact = llm.extract_fact(top, current_query)
        facts.append(fact)
        current_query = llm.generate(f"Given {facts}, what's still needed to answer: {question}")
        if current_query == "DONE":
            break
    return llm.generate(f"Answer using: {facts}\\n\\nQuestion: {question}")`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: chaining every available advanced retrieval technique on every query regardless of need, producing a slow, expensive pipeline for marginal quality gains. Route simple, single-fact questions to a single expand-and-rerank pass; reserve the multi-hop loop for queries that actually exhibit the sequential-dependency shape Chapter 51 described.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How would you decide when a research query needs multi-hop retrieval versus a single well-reranked retrieval pass?"</strong> Check whether the query can be answered from one retrieved context, or whether answering it structurally requires a fact that isn't knowable until an earlier sub-question is resolved — the same test Chapter 51 used. A classifier similar to Chapter 50's adaptive router can make this call automatically rather than always assuming the expensive path.
      </p>

      <Quiz
        question="Name the three Part VI/VII techniques this project composes."
        options={[
          "Chunking, embeddings, and vector storage",
          "Query expansion/HyDE, reranking, and multi-hop retrieval",
          "Docker, Kubernetes, and monitoring",
        ]}
        correct={1}
        explain="This project deliberately combines HyDE-style query expansion (Ch.40) for better initial retrieval, reranking (Ch.44) for precision, and multi-hop retrieval (Ch.51) for questions that need sequential fact-chasing — three techniques working together, not three alternatives."
      />

      <SummaryCard points={[
        "This project composes query expansion, reranking, and multi-hop retrieval — proof these techniques are meant to combine, not compete.",
        "Reranking runs at every hop, not just once, keeping each step's candidate set precise before the next sub-query forms.",
        "A complexity check before looping prevents paying multi-hop's cost on queries that never needed it.",
      ]}
      />

      <p>
        Research assistants dig deep into one investigation. The next project instead needs to reason across many separate, large documents at once — a genuinely different retrieval problem.
      </p>

      <ChapterPrevNext
        prev={{ id: "project-enterprise-knowledge-base", title: "Project: Enterprise Knowledge Base" }}
        next={{ id: "project-multi-document-rag", title: "Project: Multi-Document RAG" }}
        go={go}
      />
    </>
  );
}
