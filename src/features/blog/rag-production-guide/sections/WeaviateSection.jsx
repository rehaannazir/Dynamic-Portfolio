import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 32 — WEAVIATE ──────────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · depends on Ch.31 */
export function WeaviateSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="32" id="weaviate" name="Weaviate" time="8 min" color="#f472b6"
      depends={[{ id: "milvus", label: "Milvus" }]}
      intro={<>Milvus solves for raw scale. Weaviate solves for a different problem this book has emphasized since Chapter 1: keyword and semantic search fail on different queries, and Weaviate builds that combination in natively instead of leaving you to wire it together yourself.</>}
      specRows={[
        ["Deployment", "Self-hosted (open-source) or Weaviate Cloud (managed)"],
        ["Underlying index", "HNSW (Ch.26)"],
        ["Filtering / hybrid", "Native hybrid search (BM25 + vector) built in, not bolted on"],
        ["Scaling ceiling", "Horizontally scalable; strong at medium-to-large deployments"],
        ["Pricing posture", "Open-source and free self-hosted; managed Weaviate Cloud available"],
      ]}
      code={{
        filename: "weaviate_example.py",
        execution: "illustrative",
        snippet: `import weaviate

client = weaviate.connect_to_local()
docs = client.collections.get("Docs")

docs.data.insert({"source": "policy.pdf", "text": "..."}, vector=[0.12, -0.4, 0.88, ...])

results = docs.query.hybrid(query="cancellation policy", vector=[...], limit=5)
# hybrid() blends BM25 and vector scoring in one call — no separate fusion step to wire up`,
      }}
      productionInsight="Weaviate's native hybrid search means the fusion logic Chapter 37 covers in depth (reciprocal rank fusion, merging lexical and semantic results) doesn't have to be built and maintained by hand — it's a first-class query mode, which matters in practice because hand-rolled fusion logic is easy to get subtly wrong."
      commonMistake={<>Common mistake: standing up a separate keyword search system alongside a vector-only database when a hybrid-native option like Weaviate would have covered both needs in one system with one API, reducing operational surface area.</>}
      interviewQ="How does Weaviate's built-in hybrid search change the architecture of a RAG pipeline compared to a pure-vector store?"
      interviewA={<>It removes an entire integration point: instead of running separate lexical (BM25) and vector search systems and fusing their results yourself — the pattern Chapter 37 covers — a single hybrid query handles both, reducing the pipeline's moving parts and the surface area for fusion bugs.</>}
      quiz={{
        question: "What retrieval technique does Weaviate support natively that many vector-only stores don't?",
        options: ["Hybrid (keyword + vector) search", "Video transcription", "SQL joins across collections"],
        correct: 0,
        explain: "Weaviate builds BM25 (lexical) and vector search into one native hybrid query mode, rather than requiring you to run and fuse two separate systems yourself — the specific gap Chapter 37 covers for stores that don't offer this out of the box.",
      }}
      summaryPoints={[
        "Weaviate is built on HNSW, self-hosted or managed, with native hybrid (BM25 + vector) search as a first-class query mode.",
        "That native hybrid support removes an entire integration point most other vector-only stores require you to build yourself.",
        "The right choice for teams wanting hybrid search and schema-driven structure without hand-rolling fusion logic.",
      ]}
      bestFit="Teams wanting hybrid search and schema-driven structure out of the box, without building fusion logic by hand."
      transition={<>Weaviate bundles hybrid search in. The next product goes narrower and faster — built in Rust specifically for high-throughput metadata filtering.</>}
      prev={{ id: "milvus", title: "Milvus" }}
      next={{ id: "qdrant", title: "Qdrant" }}
    />
  );
}
