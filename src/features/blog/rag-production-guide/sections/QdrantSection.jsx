import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 33 — QDRANT ────────────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · depends on Ch.32 */
export function QdrantSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="33" id="qdrant" name="Qdrant" time="8 min" color="#38bdf8"
      depends={[{ id: "weaviate", label: "Weaviate" }]}
      intro={<>Weaviate bundles hybrid search in. Qdrant, written in Rust, optimizes for a narrower and equally practical concern: filtering performance at high throughput — the "search only within these documents" query pattern real applications lean on constantly.</>}
      specRows={[
        ["Deployment", "Self-hosted (open-source) or Qdrant Cloud (managed)"],
        ["Underlying index", "HNSW (Ch.26), with payload (metadata) indexing"],
        ["Filtering / hybrid", "High-performance metadata filtering; hybrid search supported"],
        ["Scaling ceiling", "Horizontally scalable; strong at high query throughput"],
        ["Pricing posture", "Open-source and free self-hosted; managed Qdrant Cloud available"],
      ]}
      code={{
        filename: "qdrant_example.py",
        execution: "illustrative",
        snippet: `from qdrant_client import QdrantClient

client = QdrantClient(url="http://localhost:6333")
client.upsert(collection_name="docs", points=[
    {"id": 1, "vector": [0.12, -0.4, 0.88, ...], "payload": {"source": "policy.pdf"}}
])

results = client.search(
    collection_name="docs", query_vector=[...], limit=5,
    query_filter={"must": [{"key": "source", "match": {"value": "policy.pdf"}}]},
)`,
      }}
      productionInsight="Qdrant's payload indexing is built specifically so metadata filters don't degrade query speed the way naive post-filtering can — relevant anywhere filtered retrieval is the common case rather than the exception, like permission-scoped search (Ch.38 covers exactly this pattern in depth) or multi-tenant systems."
      commonMistake={<>Common mistake: underestimating how much filtering throughput actually matters until a permission-scoped or multi-tenant query pattern makes it the bottleneck — Qdrant's performance profile is built around exactly this case, and it's worth evaluating before, not after, filtering becomes the slow part of a system.</>}
      interviewQ="What performance characteristic makes Qdrant attractive for filter-heavy retrieval workloads?"
      interviewA={<>Its payload indexing is designed so metadata filters stay fast at scale rather than degrading query performance the way naive post-filtering (retrieve, then discard non-matching results) does — directly relevant for permission-scoped or multi-tenant retrieval, where nearly every query carries a filter.</>}
      quiz={{
        question: "What language is Qdrant implemented in, and why might that matter for performance?",
        options: ["Python — for ML ecosystem compatibility", "Rust — for lower overhead and higher throughput", "JavaScript — for full-stack consistency"],
        correct: 1,
        explain: "Qdrant is written in Rust, which gives it lower runtime overhead than interpreted-language alternatives — a real factor in its strong filtering and query throughput at scale.",
      }}
      summaryPoints={[
        "Qdrant is Rust-based, self-hosted or managed, built on HNSW with payload indexing for fast metadata filtering.",
        "It's optimized specifically for filter-heavy workloads and high query throughput, not just raw vector search speed.",
        "The right choice when filtering performance is a first-order concern — permission-scoped search, multi-tenant systems.",
      ]}
      bestFit="Teams needing high filtering throughput alongside vector search — permission-scoped or multi-tenant retrieval especially."
      transition={<>Every product so far is a new, purpose-built system. The next one takes the opposite approach entirely — adding vector search to a database you may already be running.</>}
      prev={{ id: "weaviate", title: "Weaviate" }}
      next={{ id: "pgvector", title: "pgvector" }}
    />
  );
}
