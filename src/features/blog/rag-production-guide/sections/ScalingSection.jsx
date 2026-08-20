import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { ScalingArchitectureDiagram } from "../components/ScalingArchitectureDiagram";

/* ── CHAPTER 65 — SCALING ───────────────────────────────────
   Part VIII · Production Engineering · Expert · 12 min · depends on Ch.31, Ch.59, Ch.64 */
export function ScalingSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="65" id="scaling" name="Scaling" time="12 min" color="#f59e0b"
      depends={[
        { id: "milvus", label: "Milvus" },
        { id: "kubernetes-for-rag", label: "Kubernetes for RAG Systems" },
        { id: "caching", label: "Caching" },
      ]}
      goals={[
        "Understand why the API layer and the vector database scale by fundamentally different mechanisms",
        "Explain sharding and read replicas as the vector store's actual scaling levers",
        "Recognize why reindexing without downtime is a real, non-trivial scaling problem",
      ]}
      intro="Scaling a RAG system isn't one problem — it's at least two, and conflating them is the most common scaling mistake in this book. The API layer is stateless and scales the easy way: add more identical replicas behind a load balancer. The vector database holds actual state, and scaling it means sharding the index across nodes and adding read replicas to absorb query volume, not just spinning up more copies."
      diagram={<ScalingArchitectureDiagram />}
      code={{
        filename: "shard_config.py",
        execution: "illustrative",
        snippet: `# conceptual sharding: route each chunk to a shard by a stable hash of its id,
# so the same chunk always lands on the same shard for consistent updates
def shard_for(chunk_id, num_shards=3):
    return hash(chunk_id) % num_shards

# reads can hit any read replica of the relevant shard;
# writes go to the shard's primary and replicate out —
# reindexing a live shard needs a write-then-swap strategy to avoid downtime`,
      }}
      productionInsight="Reindexing without downtime is a real, separate problem from initial sharding — build the new index alongside the old one, warm it, then atomically swap traffic over, rather than rebuilding in place while serving live queries."
      commonMistake={<>Common mistake: scaling the easy layer (the stateless API, via more replicas) while leaving the vector database as a single instance — which is almost always the actual bottleneck at real traffic, and the one that takes real design work to fix, not just a config change.</>}
      interviewQ="Which layer of a RAG system typically becomes the scaling bottleneck first, and why?"
      interviewA={<>The vector database, because it holds state that a stateless API layer doesn't — you can't just add more identical copies without addressing consistency and index-freshness, so it needs deliberate sharding and read-replica design well before the API layer's straightforward horizontal scaling runs out of room.</>}
      quiz={{
        question: "Why is scaling a vector database harder than scaling a stateless API layer?",
        options: [
          "Vector databases are always more expensive per node",
          "It holds state — the index — that must stay consistent and available across replicas and shards",
          "It requires a different programming language",
        ],
        correct: 1,
        explain: "A stateless API replica is interchangeable — any of them can serve any request. A vector database shard holds actual index data that must stay consistent as it's updated and queried concurrently, which is a fundamentally harder scaling problem than adding identical stateless copies.",
      }}
      summaryPoints={[
        "The API layer scales horizontally and statelessly — the straightforward half of RAG scaling.",
        "The vector database scales through sharding and read replicas, since it holds state a stateless approach can't address.",
        "Reindexing a live, sharded index without downtime needs a deliberate build-alongside-and-swap strategy, not an in-place rebuild.",
      ]}
      transition="A system that scales but isn't secured just means more infrastructure exposed to the same risks — which is where this Part turns next."
      prev={{ id: "caching", title: "Caching" }}
      next={{ id: "security", title: "Security" }}
    />
  );
}
