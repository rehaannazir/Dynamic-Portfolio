import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { TraceTimelineDiagram } from "../components/TraceTimelineDiagram";

/* ── CHAPTER 62 — TRACING ───────────────────────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.61 */
export function TracingSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="62" id="tracing" name="Tracing" time="10 min" color="#f59e0b"
      depends={[{ id: "logging", label: "Logging" }]}
      goals={[
        "Understand a trace as a set of named, timed spans across a multi-stage request",
        "Instrument a RAG pipeline with per-stage timing, not just end-to-end latency",
        "See what a per-stage breakdown reveals that an aggregate latency metric hides",
      ]}
      intro="Chapter 60's monitoring gave you 'this request took 1.5 seconds.' That number alone doesn't say whether the slowness is in retrieval, reranking, or generation — which is exactly the gap distributed tracing fills, by timing each stage as its own named span within one request."
      diagram={<TraceTimelineDiagram />}
      code={{
        filename: "tracing.py",
        execution: "illustrative",
        snippet: `from opentelemetry import trace
tracer = trace.get_tracer("rag-pipeline")

def answer(question):
    with tracer.start_as_current_span("embed_query"):
        query_vector = embed(question)
    with tracer.start_as_current_span("vector_search"):
        chunks = vector_store.query(query_vector)
    with tracer.start_as_current_span("rerank"):
        chunks = reranker.rerank(question, chunks)
    with tracer.start_as_current_span("generate"):
        return llm.generate(build_prompt(question, chunks))

# each span records its own duration, nested under one trace ID per request`,
      }}
      productionInsight="Tracing pays for itself the first time a latency spike turns out to be in an unexpected stage — reranking suddenly taking 3x longer, say, rather than the generation call everyone assumed was the bottleneck."
      commonMistake={<>Common mistake: only tracing the outer API call and treating retrieval-plus-generation as one opaque span. That gives you the same aggregate number monitoring already provides — the entire value of tracing is in the per-stage breakdown, which requires instrumenting each stage as its own span.</>}
      interviewQ="What does a trace give you that aggregate latency metrics don't?"
      interviewA={<>A per-stage breakdown of where time actually went within one request — aggregate latency tells you the total was slow, a trace tells you it was slow specifically because reranking took 220ms and generation took 1.2s, which points directly at what to optimize instead of guessing.</>}
      quiz={{
        question: "In distributed tracing terminology, what is a 'span'?",
        options: [
          "The total duration of an entire trace",
          "A single named, timed operation within a larger trace",
          "A type of database index",
        ],
        correct: 1,
        explain: "A span is one timed operation — 'vector search', 'rerank', 'generate' — nested within the larger trace for a request. A trace is the collection of spans for one request; a span is one piece of it.",
      }}
      summaryPoints={[
        "A trace is a set of named, timed spans nested under one request — the per-stage breakdown aggregate latency numbers don't provide.",
        "Instrumenting each pipeline stage as its own span is what makes tracing useful — one opaque outer span just repeats what monitoring already shows.",
        "Tracing turns 'the request was slow' into 'the request was slow because of this specific stage,' pointing directly at what to fix.",
      ]}
      transition="Monitoring, logging, and tracing all assume the system is already deployed. The next chapter is about how it gets deployed, safely, every time it changes."
      prev={{ id: "logging", title: "Logging" }}
      next={{ id: "cicd-for-rag", title: "CI/CD for RAG" }}
    />
  );
}
