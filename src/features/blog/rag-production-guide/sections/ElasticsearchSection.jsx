import { Server, X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { VectorDbSpecTable } from "../components/VectorDbSpecTable";
import { PartVComparisonMatrix } from "../components/PartVComparisonMatrix";

/* ── CHAPTER 36 — ELASTICSEARCH ─────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · closes Part V, depends on Ch.35
   Not using VectorDbChapterTemplate — this chapter also carries the Part's master comparison
   table, breaking the otherwise-fixed template on purpose for its closing role. */
export function ElasticsearchSection({ go }) {
  return (
    <>
      <ChapterHeader num="36" part="Part V — Vector Databases" difficulty="Intermediate" time="8 min"
        depends={[{ id: "lancedb", label: "LanceDB" }]} go={go} color="#facc15" />
      <h2 id="elasticsearch">Elasticsearch</h2>

      <LearningGoalCard goals={[
        "Understand Elasticsearch's vector support as capability added to an existing search engine, not a purpose-built vector database",
        "Recognize the argument for adding vectors to an existing Elasticsearch deployment rather than introducing a new system",
        "Compare all eight products from this Part on one table, by constraint rather than popularity",
      ]} />

      <p>
        Every product so far was built with vectors as a first-class concern from the start. Elasticsearch is the deliberate exception closing out this Part — a full-text search engine, with a long history predating the current wave of vector databases entirely, that added dense vector fields and ANN search on top of what it already did well: lexical search at scale. It's the most direct living link back to Chapter 1's inverted index.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <VectorDbSpecTable name="Elasticsearch" col="#facc15" rows={[
          ["Deployment", "Self-hosted (open-source core) or Elastic Cloud (managed)"],
          ["Underlying index", "HNSW (Ch.26), via Lucene's vector search support"],
          ["Filtering / hybrid", "Best-in-class lexical search (BM25, Ch.1) natively paired with vector search"],
          ["Scaling ceiling", "Built for large-scale distributed search — its original, decades-old design center"],
          ["Pricing posture", "Open-source core free; managed Elastic Cloud and paid tiers available"],
        ]} />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="elasticsearch_example.json"
        note="query DSL, not a client library call — Elasticsearch's native query shape"
        code={`PUT /docs/_doc/1
{ "source": "policy.pdf", "text": "...", "embedding": [0.12, -0.4, 0.88] }

GET /docs/_search
{
  "query": {
    "bool": {
      "must": { "match": { "text": "cancellation policy" } },
      "should": { "knn": { "field": "embedding", "query_vector": [...], "k": 5 } }
    }
  }
}`}
      />

      <Callout icon={Server} color="#f59e0b">
        Elasticsearch's argument isn't that it's the best vector database in isolation — it's that if you're already running Elasticsearch for logs, application search, or full-text indexing, adding vector fields to existing documents is often less operationally costly than introducing an entirely separate vector database and keeping two systems' data in sync.
      </Callout>

      <Callout icon={X} color="#ef4444">
        Common mistake: adopting Elasticsearch specifically as a new vector database, from scratch, when a purpose-built option would serve that narrower need with less operational surface area — its strongest argument is incremental addition to an existing deployment, not a fresh start.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's the argument for adding vector search to an existing Elasticsearch deployment instead of introducing a dedicated vector database?"</strong> Avoiding a second system to operate and keep in sync — if your documents are already indexed in Elasticsearch for full-text search, adding a vector field lets hybrid lexical-plus-semantic search happen in one query against data that's already there, rather than duplicating it into a separate store.
      </p>

      <Quiz
        question="Which of the eight products in this Part is a general search engine with vector capability added, not a purpose-built vector database from the start?"
        options={["Weaviate", "Elasticsearch", "Qdrant"]}
        correct={1}
        explain="Elasticsearch predates the current wave of dedicated vector databases by over a decade as a full-text search engine — dense vector fields and ANN search were added on top of its existing lexical search capability, not the other way around."
      />

      <h3>The full picture</h3>
      <p>
        Eight products, eight different bets on deployment model, index type, and scale. None of them is universally correct — the decision framework, and how it plugs into the rest of this book's evaluation and production chapters, matters more than any single row on this table.
      </p>

      <PartVComparisonMatrix />

      <SummaryCard points={[
        "Elasticsearch added vector search to an existing, mature full-text search engine — not a purpose-built vector database from day one.",
        "Its strongest argument is incremental: adding vectors to data already indexed there, avoiding a second system to operate.",
        "Across all eight products in this Part, the right choice is always a function of deployment constraints and scale — never popularity alone.",
      ]}
      />

      <p>
        That closes Part V. You've gone from the raw algorithms (Part IV) to the products built around them (Part V) — a complete map from mechanism to purchase decision. Part VI returns to the query itself, and to a question this book has assumed away until now: is a single retrieval pass ever actually enough?
      </p>

      <ChapterPrevNext
        prev={{ id: "lancedb", title: "LanceDB" }}
        next={{ id: "hybrid-search", title: "Hybrid Search" }}
        go={go}
      />
    </>
  );
}
