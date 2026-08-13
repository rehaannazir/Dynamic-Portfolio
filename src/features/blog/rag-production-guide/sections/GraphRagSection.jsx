import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { EntityGraphDiagram } from "../components/EntityGraphDiagram";

/* ── CHAPTER 46 — GRAPHRAG ──────────────────────────────────
   Part VII · Advanced RAG · Advanced · 12 min · opens Part VII, depends on Ch.6, Ch.16 */
export function GraphRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="46" part="Part VII — Advanced RAG" difficulty="Advanced" time="12 min"
        depends={[{ id: "embeddings", label: "Embeddings" }, { id: "vector-storage", label: "Vector Databases: The Storage Layer" }]} go={go} color="#fb923c" />
      <h2 id="graphrag">GraphRAG</h2>

      <LearningGoalCard goals={[
        "Understand entity-relationship graph construction as a retrieval substrate distinct from vector similarity",
        "Explain what community summarization adds on top of a raw entity graph",
        "Recognize the specific corpus shape where GraphRAG's build cost is actually worth paying",
      ]} />

      <p>
        Everything from Part VI retrieves by similarity — closer in embedding space wins. GraphRAG asks a genuinely different question: not "what's semantically similar to this query," but "what's <em>connected</em> to what this query is about." That's a real, structural alternative to vector search, not a refinement of it.
      </p>

      <h3>Building the substrate</h3>
      <p>
        GraphRAG starts by running entity and relationship extraction over your corpus — an LLM pass that pulls out named entities ("Acme Corp," "Pro Plan," "Payment Vendor") and the relationships connecting them, building an explicit knowledge graph instead of (or alongside) a vector index. On top of that raw graph, community detection groups tightly-connected clusters of entities and generates a summary for each cluster — so a query about "billing" can retrieve the whole billing community's summary at once, not just whichever single chunk happened to mention a billing term.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <EntityGraphDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="graph_build.py"
        code={`def build_graph(documents):
    graph = nx.Graph()
    for doc in documents:
        entities, relations = llm.extract_entities_and_relations(doc.text)
        for e in entities:
            graph.add_node(e.name, type=e.type)
        for src, rel, dst in relations:
            graph.add_edge(src, dst, relation=rel)

    communities = detect_communities(graph)          # cluster tightly-connected entities
    for community in communities:
        community.summary = llm.summarize(community.entities, community.edges)
    return graph, communities

# retrieval can now traverse edges ("what connects to Pro Plan?")
# instead of only searching by embedding similarity`}
      />

      <p>
        This is expensive to build and expensive to keep current — every document ingestion now includes an LLM extraction pass, and the graph needs rebuilding as documents change. That cost is worth paying specifically when queries genuinely need relationships a flat chunk index can't represent — "which vendors are connected to accounts that also use the Pro plan" is a graph-traversal question, not a similarity question, and no amount of better embeddings answers it.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: reaching for GraphRAG's real ingestion-time cost before confirming your corpus and your actual queries need relationship structure at all. Most RAG use cases are well served by Part VI's techniques alone — GraphRAG earns its complexity on a specific, relationship-dense shape of question, not as a general upgrade.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What kind of question does GraphRAG answer better than vector search, and why?"</strong> Questions that depend on relationships between entities — "what connects to what" — rather than semantic similarity to a query. A flat vector index has no notion of an explicit edge between two entities; a graph does, which is exactly the structure multi-entity, relationship-shaped questions need.
      </p>

      <Quiz
        question="GraphRAG retrieves by traversing relationships between entities, instead of computing what?"
        options={["Token counts", "Vector similarity", "File sizes"]}
        correct={1}
        explain="GraphRAG's core alternative to Part VI's whole toolkit is retrieving via explicit graph edges — traversal — rather than via nearest-neighbor vector similarity, the mechanism every earlier retrieval chapter in this book has relied on."
      />

      <SummaryCard points={[
        "GraphRAG builds an explicit entity-relationship graph via LLM extraction, then summarizes tightly-connected communities within it.",
        "It retrieves by traversing relationships, not by vector similarity — a structural alternative, not a refinement.",
        "The build and maintenance cost is real — worth it specifically for relationship-dense queries a flat index genuinely can't answer.",
      ]} />

      <p>
        Graphs change <em>what</em> gets retrieved and how. The next chapter changes <em>who</em> decides — handing control over retrieval itself to the model, mid-generation.
      </p>

      <ChapterPrevNext
        prev={{ id: "cross-encoders", title: "Cross-Encoders" }}
        next={{ id: "agentic-rag", title: "Agentic RAG" }}
        go={go}
      />
    </>
  );
}
