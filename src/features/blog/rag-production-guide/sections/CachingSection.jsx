import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { CachingComparator } from "../components/CachingComparator";

/* ── CHAPTER 64 — CACHING ───────────────────────────────────
   Part VIII · Production Engineering · Expert · 11 min · depends on Ch.8, Ch.15, Ch.19
   Math: cache-hit cost savings modeled as a simple blended formula (in the intro prose,
   not a separate derivation section — the interactive comparator IS the worked example). */
export function CachingSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="64" id="caching" name="Caching" time="11 min" color="#f59e0b"
      depends={[
        { id: "cosine-similarity", label: "Cosine Similarity" },
        { id: "generating-embeddings", label: "Generating Embeddings for Your Pipeline" },
        { id: "llm-response-generation", label: "LLM Response Generation" },
      ]}
      goals={[
        "Distinguish embedding caching from semantic response caching — different layers, different savings",
        "Model the blended cost/latency of a system with caching, given a real hit rate",
        "Set a semantic cache's similarity threshold defensibly, not by guessing",
      ]}
      intro="Two separate caching layers pay off in a RAG system. An embedding cache avoids re-embedding identical or near-identical text seen before. A semantic cache goes further: it serves a stored answer for a new query that's semantically close enough to a past one, skipping retrieval and generation entirely. The math is simple — expected cost per query blends the cheap cached path and the expensive uncached path, weighted by hit rate: blended_cost = hit_rate × cached_cost + (1 − hit_rate) × full_cost. At real query volume, even a modest hit rate compounds into a large saving, because it's applied to every single request, forever."
      diagram={<CachingComparator />}
      code={{
        filename: "semantic_cache.py",
        execution: "illustrative",
        snippet: `def get_or_generate(question, similarity_threshold=0.95):
    query_vector = embed(question)
    cached = cache.find_nearest(query_vector)

    if cached and cached.score >= similarity_threshold:
        return cached.answer   # skip retrieval AND generation entirely

    answer = rag_answer(question)
    cache.store(query_vector, answer)
    return answer`,
      }}
      productionInsight="Embedding caching and semantic response caching solve different problems and are worth building separately — embedding caching saves on the cheaper embedding call, semantic caching saves on the far more expensive generation call, and the two have very different hit-rate profiles in practice."
      commonMistake={<>Common mistake: setting a semantic cache's similarity threshold too low (too permissive), serving a cached answer for a query that's similar in wording but actually asking something different — "how do I cancel" and "how do I upgrade" can embed closer together than a loose threshold accounts for.</>}
      interviewQ="What's the risk of setting a semantic cache's similarity threshold too low?"
      interviewA={<>Two genuinely different questions can embed close enough together to pass a loose threshold, causing the cache to confidently serve a wrong answer instead of a fresh one — a false cache hit is worse than a cache miss, because it looks correct and costs nothing to detect without separate evaluation.</>}
      quiz={{
        question: "Which two caching layers are most valuable in a RAG pipeline?",
        options: [
          "Browser cache and DNS cache",
          "Embedding cache and semantic response cache",
          "CPU cache and disk cache",
        ],
        correct: 1,
        explain: "Embedding caching avoids re-computing embeddings for repeated or near-identical text; semantic response caching skips retrieval and generation entirely for a sufficiently similar past query — the two target different, expensive stages of the pipeline.",
      }}
      summaryPoints={[
        "Blended cost per query = hit_rate × cached_cost + (1 − hit_rate) × full_cost — even a modest hit rate compounds significantly at real volume.",
        "Embedding caching and semantic response caching are separate layers targeting different, expensive pipeline stages.",
        "A too-permissive similarity threshold causes false cache hits — confidently wrong answers that cost nothing to detect on their own.",
      ]}
      transition="Caching helps one instance serve more traffic for less. Scaling is about running many instances at once, correctly — the next chapter's actual subject."
      prev={{ id: "cicd-for-rag", title: "CI/CD for RAG" }}
      next={{ id: "scaling", title: "Scaling" }}
    />
  );
}
