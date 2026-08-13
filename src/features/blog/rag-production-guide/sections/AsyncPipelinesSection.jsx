import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { ComparisonBars } from "../components/ComparisonBars";

/* ── CHAPTER 57 — ASYNC PIPELINES ──────────────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.54 */
export function AsyncPipelinesSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="57" id="async-pipelines" name="Async Pipelines" time="10 min" color="#f59e0b"
      depends={[{ id: "fastapi-for-rag", label: "FastAPI for RAG Services" }]}
      goals={[
        "Understand why a RAG pipeline is I/O-bound, not CPU-bound",
        "Convert a synchronous retrieval-and-generation pipeline to async",
        "Recognize why async is the highest-leverage performance change available before touching infrastructure",
      ]}
      intro="Almost every step in a RAG pipeline — embedding API calls, vector DB queries, LLM generation — spends its time waiting on a network response, not computing. That makes it a strong candidate for async execution, often before any infrastructure scaling is needed at all."
      diagram={
        <ComparisonBars
          title="Illustrative total time to serve 10 concurrent requests"
          rows={[
            { label: "Synchronous (one at a time)", value: 10, col: "#ef4444" },
            { label: "Async (overlapped I/O waits)", value: 1.5, col: "#10b981" },
          ]}
          unit="× single-request time"
        />
      }
      code={{
        filename: "async_pipeline.py",
        execution: "runnable",
        snippet: `import asyncio

# synchronous — each request's I/O wait blocks the next request entirely
def answer_sync(question):
    chunks = retrieve(question)       # blocks on network I/O
    return generate(question, chunks)  # blocks on network I/O

# async — the event loop serves other requests while this one waits
async def answer_async(question):
    chunks = await retrieve_async(question)
    return await generate_async(question, chunks)

# 10 concurrent requests: sync serves them one at a time,
# async overlaps their I/O waits and finishes far sooner`,
      }}
      productionInsight="Async is the highest-leverage performance change available before touching any infrastructure — it costs no additional servers or hardware, only rewriting blocking calls as awaited ones."
      commonMistake={<>Common mistake: writing <code>async def</code> everywhere but calling a synchronous embedding or database client inside it without awaiting anything — the function is syntactically async but still blocks the event loop exactly like the synchronous version, silently forfeiting the entire benefit.</>}
      interviewQ="Why is a RAG pipeline a good candidate for async execution specifically?"
      interviewA={<>Because nearly every stage — the embedding call, the vector DB query, the LLM generation call — is waiting on a network response rather than doing CPU-bound computation. Async lets the event loop serve other requests during those waits instead of sitting idle, which is exactly the workload shape async excels at.</>}
      quiz={{
        question: "Is embedding-API latency an I/O-bound cost or a CPU-bound cost?",
        options: ["I/O-bound", "CPU-bound", "Neither — it's negligible"],
        correct: 0,
        explain: "The wait for an embedding API call is dominated by network round-trip time, not local computation — exactly the kind of wait async execution is designed to overlap with other work instead of blocking on.",
      }}
      summaryPoints={[
        "A RAG pipeline's dominant cost is waiting on network I/O, not computing — the workload shape async execution is built for.",
        "Converting blocking calls to properly awaited async ones lets concurrent requests overlap their I/O waits instead of queuing.",
        "An async function that calls a synchronous client under the hood gets none of the benefit, silently.",
      ]}
      transition="A fast async service still needs to be deployable, reproducible, and portable — which starts with containerization."
      prev={{ id: "llamaindex-in-production", title: "LlamaIndex in Production" }}
      next={{ id: "docker-for-rag", title: "Docker for RAG Systems" }}
    />
  );
}
