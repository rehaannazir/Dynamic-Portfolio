import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 30 — PINECONE ──────────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · depends on Ch.29 */
export function PineconeSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="30" id="pinecone" name="Pinecone" time="8 min" color="#10b981"
      depends={[{ id: "chroma", label: "Chroma" }]}
      intro={<>Chroma optimizes for zero-friction local development. Pinecone sits at the opposite end of the operational trade — fully managed, no self-hosting option at all, in exchange for not having to run any of it yourself.</>}
      specRows={[
        ["Deployment", "Fully managed cloud service — no self-hosted option"],
        ["Underlying index", "Proprietary, serverless architecture (ANN principles from Part IV apply)"],
        ["Filtering / hybrid", "Strong metadata filtering; hybrid (sparse+dense) search supported"],
        ["Scaling ceiling", "Built for large-scale, high-throughput production workloads"],
        ["Pricing posture", "Usage-based managed pricing — no infrastructure to operate, but no free self-host"],
      ]}
      code={{
        filename: "pinecone_example.py",
        execution: "illustrative",
        snippet: `from pinecone import Pinecone

pc = Pinecone(api_key="...")
index = pc.Index("docs")

index.upsert(vectors=[
    {"id": "chunk-1", "values": [0.12, -0.4, 0.88, ...], "metadata": {"source": "policy.pdf"}}
])

results = index.query(vector=[...], top_k=5, filter={"source": "policy.pdf"})`,
      }}
      productionInsight="Pinecone removes essentially all infrastructure ownership — no cluster to size, patch, or scale manually — which is exactly what makes it attractive for teams without dedicated infra capacity, and exactly what makes it a poor fit for anyone with hard data-residency requirements that rule out a managed third-party cloud service."
      commonMistake={<>Common mistake: choosing a fully managed service without checking whether its operational model (data residency, network egress, vendor lock-in) fits real constraints — the convenience of zero infrastructure ownership is a genuine trade, not a free upgrade over self-hosted options.</>}
      interviewQ="What operational burden does a managed vector database like Pinecone remove, and what control does it take away in exchange?"
      interviewA={<>It removes cluster sizing, patching, scaling, and index maintenance entirely — you send vectors and queries, it handles the rest. In exchange, you give up self-hosting control: no choice of underlying index implementation, no on-premise deployment, and dependency on the vendor's infrastructure and pricing model.</>}
      quiz={{
        question: "Is Pinecone self-hosted, managed, or both?",
        options: ["Self-hosted only", "Managed only — no self-hosted option", "Both, user's choice"],
        correct: 1,
        explain: "Pinecone is exclusively a managed cloud service — there is no self-hosted deployment option, unlike Chroma, Milvus, Weaviate, or Qdrant, all of which support self-hosting.",
      }}
      summaryPoints={[
        "Pinecone is managed-only — no self-hosted option — trading infrastructure control for zero operational burden.",
        "It supports strong metadata filtering and hybrid search, built for large-scale, high-throughput production traffic.",
        "The right choice for teams that want zero infrastructure ownership and are comfortable with a managed-service cost and data-residency model.",
      ]}
      bestFit="Teams that want zero infrastructure ownership and are comfortable with a managed-service cost model and data residency constraints."
      transition={<>Pinecone trades control for convenience at any scale. The next product goes the other direction entirely — open-source, self-hosted, and built specifically for billion-vector scale.</>}
      prev={{ id: "chroma", title: "Chroma" }}
      next={{ id: "milvus", title: "Milvus" }}
    />
  );
}
