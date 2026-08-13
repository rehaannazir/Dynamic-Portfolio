import { ProductionChapterTemplate } from "./ProductionChapterTemplate";

/* ── CHAPTER 56 — LLAMAINDEX IN PRODUCTION ─────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.55 (contrast) */
export function LlamaIndexProductionSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="56" id="llamaindex-in-production" name="LlamaIndex in Production" time="10 min" color="#f59e0b"
      depends={[{ id: "langchain-in-production", label: "LangChain in Production" }]}
      goals={[
        "Understand LlamaIndex's indexing-centric abstractions: index types, query engines, data connectors",
        "Build a production-shaped ingestion and query pipeline in its actual API shape",
        "Choose between LangChain and LlamaIndex based on what kind of problem the project actually is",
      ]}
      intro="LlamaIndex solves an overlapping problem to Chapter 55's LangChain from a different starting point: instead of composing a chain of arbitrary steps, it starts from the data and asks how it should be indexed and queried. Production teams frequently end up using pieces of both."
      diagram={
        <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
          aria-label="LangChain is orchestration-first, composing arbitrary chains of steps. LlamaIndex is indexing-first, centered on how documents are indexed and queried.">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-xl p-4" style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.25)" }}>
              <div className="mono text-xs font-semibold text-blue-300 mb-2">LangChain — orchestration-first</div>
              <p className="text-xs text-slate-400">Compose arbitrary steps into a chain: retriever, prompt, model, parser, tools, agents. General-purpose glue.</p>
            </div>
            <div className="rounded-xl p-4" style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)" }}>
              <div className="mono text-xs font-semibold text-violet-300 mb-2">LlamaIndex — indexing-first</div>
              <p className="text-xs text-slate-400">Start from your data: connectors, index types, and query engines purpose-built for retrieval-heavy pipelines.</p>
            </div>
          </div>
        </div>
      }
      code={{
        filename: "llamaindex_pipeline.py",
        execution: "illustrative",
        snippet: `from llama_index.core import VectorStoreIndex, SimpleDirectoryReader

documents = SimpleDirectoryReader("./policies").load_data()   # a data connector
index = VectorStoreIndex.from_documents(documents)              # Ch.14-16 handled internally

query_engine = index.as_query_engine(similarity_top_k=5)
response = query_engine.query("What's the cancellation policy?")`,
      }}
      productionInsight="LlamaIndex's data connectors are worth their weight specifically when ingestion sources are varied and numerous — a project pulling from a dozen different systems benefits more from its connector ecosystem than a project with one clean document folder."
      commonMistake={<>Common mistake: picking a framework by community size or hype rather than by whether the project is fundamentally an indexing problem (many varied data sources, standard retrieval patterns — LlamaIndex's strength) or an orchestration problem (custom multi-step logic, agents, tool use — LangChain's strength).</>}
      interviewQ="When would you reach for LlamaIndex over LangChain, or vice versa?"
      interviewA={<>LlamaIndex when the project is fundamentally about ingesting and querying varied data sources with fairly standard retrieval patterns — its connector ecosystem and index abstractions do real work there. LangChain when the pipeline needs custom multi-step orchestration, agents, or tool-calling logic that doesn't map cleanly onto "index this data, then query it."</>}
      quiz={{
        question: "LlamaIndex's core abstraction is centered on which of the following?",
        options: ["Chains and agents", "Indexes and query engines", "Container orchestration"],
        correct: 1,
        explain: "Where LangChain centers on composing arbitrary chains, LlamaIndex centers on index types and query engines — the data-first abstraction that makes it a natural fit for retrieval-heavy pipelines pulling from varied sources.",
      }}
      summaryPoints={[
        "LlamaIndex and LangChain solve overlapping problems from different starting points: indexing-first versus orchestration-first.",
        "LlamaIndex's connector ecosystem earns its place specifically with varied, numerous data sources.",
        "Production teams often use pieces of both rather than picking one exclusively — the choice is per-problem, not per-project.",
      ]}
      transition="Whichever framework builds the pipeline, it needs to run efficiently under real concurrent load — which means confronting async directly."
      prev={{ id: "langchain-in-production", title: "LangChain in Production" }}
      next={{ id: "async-pipelines", title: "Async Pipelines" }}
    />
  );
}
