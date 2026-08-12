import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 29 — CHROMA ────────────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · opens Part V, depends on Ch.28 */
export function ChromaSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="29" id="chroma" name="Chroma" time="8 min" color="#3b82f6"
      depends={[{ id: "scann", label: "ScaNN" }]}
      intro={<>Part IV covered the algorithms running underneath every vector database. This Part is the buyer's guide to the actual products — starting with the one most people's first real RAG project reaches for, because it's the fastest path from zero to a working prototype.</>}
      specRows={[
        ["Deployment", "Embedded (in-process) by default, or client-server mode"],
        ["Underlying index", "HNSW (Ch.26), via hnswlib"],
        ["Filtering / hybrid", "Metadata filtering; no native lexical/BM25 hybrid"],
        ["Scaling ceiling", "Small to medium corpora — not built for billion-scale"],
        ["Pricing posture", "Open-source and free self-hosted; managed Chroma Cloud available"],
      ]}
      code={{
        filename: "chroma_example.py",
        execution: "illustrative",
        snippet: `import chromadb

client = chromadb.Client()   # in-process — no server to run for local dev
collection = client.create_collection("docs")

collection.add(
    ids=["chunk-1"],
    embeddings=[[0.12, -0.4, 0.88, ...]],
    metadatas=[{"source": "policy.pdf"}],
)

results = collection.query(query_embeddings=[[...]], n_results=5)`,
      }}
      productionInsight="Chroma's embedded mode means zero infrastructure to stand up for local development or a small production deployment — the trade is that it's not the tool reaching for at genuine large scale; teams that outgrow it typically migrate to a distributed option later in this chapter."
      commonMistake={<>Common mistake: starting a project on Chroma assuming it'll scale indefinitely without a migration plan. It's an excellent starting point precisely because it's low-friction — plan for a possible move to a distributed option (Milvus, Weaviate, Qdrant) if the corpus is expected to grow past what a single embedded instance can comfortably hold.</>}
      interviewQ="When would Chroma be the wrong choice for a production deployment?"
      interviewA={<>At genuine scale — many millions to billions of vectors, or high-throughput multi-tenant traffic — where a distributed, purpose-built option gives more control over sharding, replication, and horizontal scaling than an embedded, single-process design was built to offer.</>}
      quiz={{
        question: "Chroma is best categorized, by default, as which deployment model?",
        options: ["Fully managed cloud-only service", "Embedded / local-first, with an optional client-server mode", "A Postgres extension"],
        correct: 1,
        explain: "Chroma's default mode runs in-process — no separate server required for local development — with a client-server mode available for shared/production use. That's what makes it the fastest path from zero to a working prototype.",
      }}
      summaryPoints={[
        "Chroma runs embedded by default — the lowest-friction path from zero to a working local RAG prototype.",
        "It's built on HNSW (Chapter 26) under the hood, with metadata filtering but no native lexical hybrid search.",
        "The right choice for prototyping and small-to-medium self-hosted deployments — not the default choice at genuine large scale.",
      ]}
      bestFit="Fastest path from zero to a working local RAG prototype, or a small-to-medium self-hosted production deployment."
      transition={<>Chroma optimizes for getting started fast. The next product optimizes for the opposite end of that trade — zero infrastructure ownership, at the cost of running only as a managed cloud service.</>}
      prev={{ id: "scann", title: "ScaNN" }}
      next={{ id: "pinecone", title: "Pinecone" }}
    />
  );
}
