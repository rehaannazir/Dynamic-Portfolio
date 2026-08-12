import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 34 — PGVECTOR ──────────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · depends on Ch.33 */
export function PgvectorSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="34" id="pgvector" name="pgvector" time="8 min" color="#818cf8"
      depends={[{ id: "qdrant", label: "Qdrant" }]}
      intro={<>Every product so far is a dedicated system standing up new infrastructure. pgvector asks the opposite question: if you're already running Postgres, do you actually need a new database at all — or just an extension?</>}
      specRows={[
        ["Deployment", "A Postgres extension — runs wherever Postgres already runs"],
        ["Underlying index", "IVFFlat (Ch.23) or HNSW (Ch.26), selectable per index"],
        ["Filtering / hybrid", "Full SQL WHERE clauses — filtering is just relational queries"],
        ["Scaling ceiling", "Scales with Postgres itself — solid at small-to-medium, more effort at very large scale"],
        ["Pricing posture", "Free, open-source extension; cost is whatever your existing Postgres hosting already costs"],
      ]}
      code={{
        filename: "pgvector_example.sql",
        execution: "illustrative",
        snippet: `CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE docs (
    id bigserial PRIMARY KEY,
    source text,
    embedding vector(768)
);

CREATE INDEX ON docs USING hnsw (embedding vector_cosine_ops);

SELECT source FROM docs
WHERE source = 'policy.pdf'          -- ordinary SQL filtering, no separate API
ORDER BY embedding <=> '[...]'       -- <=> is cosine distance
LIMIT 5;`,
      }}
      productionInsight="The real advantage of pgvector isn't a performance claim — it's operational: no new system to run, back up, monitor, or grant access to. For a team already invested in Postgres, that consolidation is often worth more than whatever raw speed a dedicated vector database might offer at moderate scale."
      commonMistake={<>Common mistake: dismissing pgvector as "not a real vector database" without weighing what it actually saves — one fewer system in production, transactional consistency between vector and relational data, and SQL as the query language instead of a separate API to learn.</>}
      interviewQ="What's the main trade-off of using pgvector instead of a purpose-built vector database?"
      interviewA={<>You gain operational simplicity — one database instead of two, ordinary SQL for filtering, transactional consistency between vectors and relational data — at the cost of scaling headroom and specialized features (like Weaviate's native hybrid search or Qdrant's filtering throughput) that dedicated vector databases are built specifically to optimize.</>}
      quiz={{
        question: "pgvector adds vector search capability to which existing database?",
        options: ["MongoDB", "PostgreSQL", "Redis"],
        correct: 1,
        explain: "pgvector is a PostgreSQL extension — it adds a vector column type and ANN indexing directly into Postgres, rather than being a standalone database of its own.",
      }}
      summaryPoints={[
        "pgvector is a Postgres extension, not a standalone database — it runs wherever Postgres already runs.",
        "Filtering is just ordinary SQL, and vector data lives transactionally consistent alongside relational data.",
        "The right choice for teams already running Postgres who want vector search without adding a new system to operate.",
      ]}
      bestFit="Teams already running Postgres who want vector search without adding new infrastructure to operate."
      transition={<>pgvector adds vectors to an existing relational database. The next product takes yet another angle — embedded like Chroma, but built on a columnar format with built-in dataset versioning.</>}
      prev={{ id: "qdrant", title: "Qdrant" }}
      next={{ id: "lancedb", title: "LanceDB" }}
    />
  );
}
