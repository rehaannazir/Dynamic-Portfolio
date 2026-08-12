import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 31 — MILVUS ────────────────────────────────────
   Part V · Vector Databases · Intermediate · 8 min · depends on Ch.30 */
export function MilvusSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="31" id="milvus" name="Milvus" time="8 min" color="#8b5cf6"
      depends={[{ id: "pinecone", label: "Pinecone" }]}
      intro={<>Pinecone gives up self-hosting for zero operational burden. Milvus is the open-source answer for teams that need that control back — a distributed system purpose-built for the scale where a single embedded instance genuinely isn't enough.</>}
      specRows={[
        ["Deployment", "Self-hosted (open-source) or Zilliz Cloud (managed)"],
        ["Underlying index", "Multiple — IVF, HNSW, and others (Ch.23, Ch.26), chosen per collection"],
        ["Filtering / hybrid", "Metadata filtering; hybrid search supported"],
        ["Scaling ceiling", "Built for billion-vector scale, horizontally distributed"],
        ["Pricing posture", "Open-source and free self-hosted; managed Zilliz Cloud available"],
      ]}
      code={{
        filename: "milvus_example.py",
        execution: "illustrative",
        snippet: `from pymilvus import MilvusClient

client = MilvusClient("milvus_demo.db")   # or a full distributed cluster endpoint
client.create_collection(collection_name="docs", dimension=768)

client.insert(collection_name="docs", data=[
    {"id": 1, "vector": [0.12, -0.4, 0.88, ...], "source": "policy.pdf"}
])

results = client.search(collection_name="docs", data=[[...]], limit=5)`,
      }}
      productionInsight="Milvus's index-type flexibility — choosing IVF, HNSW, or other Part IV algorithms per collection — is real power that comes with real operational complexity: running a distributed system well requires more from a team than pointing at a managed endpoint does. That complexity is the actual cost of the control it hands back."
      commonMistake={<>Common mistake: reaching for Milvus's distributed architecture at a scale that doesn't need it, absorbing real operational complexity (cluster management, distributed consistency) for a corpus that would run comfortably on a much simpler option.</>}
      interviewQ="What use case justifies Milvus's added operational complexity over a simpler embedded option like Chroma?"
      interviewA={<>Genuine large scale — hundreds of millions to billions of vectors — or a need for index-type flexibility (choosing IVF vs. HNSW per collection based on workload) that an embedded, single-index-type product doesn't offer. Below that scale, the distributed system's operational overhead usually isn't worth taking on.</>}
      quiz={{
        question: "Milvus is generally the right choice at what scale?",
        options: ["Only tiny prototypes under 1,000 vectors", "Very large — hundreds of millions to billions of vectors", "It has no meaningful scale ceiling either way"],
        correct: 1,
        explain: "Milvus's distributed architecture is specifically built for large-scale deployments — its value proposition is weakest at small scale, where its operational complexity outweighs the benefit, and strongest at the scale simpler options struggle with.",
      }}
      summaryPoints={[
        "Milvus is open-source and self-hosted (or managed via Zilliz Cloud), built for horizontally distributed, billion-vector scale.",
        "It supports multiple Part IV index types natively, chosen per collection based on workload — real flexibility, real operational complexity.",
        "The right choice for large enterprise deployments needing horizontal scale and index-type control, not for small or simple projects.",
      ]}
      bestFit="Large enterprise deployments needing horizontal scale and index-type flexibility that an embedded option can't offer."
      transition={<>Milvus solves for scale. The next product solves for a different axis entirely — built-in hybrid search and schema structure, out of the box.</>}
      prev={{ id: "pinecone", title: "Pinecone" }}
      next={{ id: "weaviate", title: "Weaviate" }}
    />
  );
}
