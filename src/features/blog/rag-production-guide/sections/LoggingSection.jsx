import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { LogSchemaDiagram } from "../components/LogSchemaDiagram";

/* ── CHAPTER 61 — LOGGING ───────────────────────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.60 */
export function LoggingSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="61" id="logging" name="Logging" time="10 min" color="#f59e0b"
      depends={[{ id: "monitoring", label: "Monitoring" }]}
      goals={[
        "Define the minimum field set that makes a bad RAG answer debuggable after the fact",
        "Understand why the retrieved chunks belong in the log, not just the final answer",
        "Handle PII considerations in logs without losing debuggability",
      ]}
      intro="Monitoring told you something is wrong in aggregate. Logging is what lets you find out why for one specific bad answer, days after it happened — which only works if the log captured the whole causal chain, not just the outcome."
      diagram={<LogSchemaDiagram />}
      code={{
        filename: "structured_log.py",
        execution: "illustrative",
        snippet: `def log_request(question, chunks, prompt, answer, model_meta):
    logger.info("rag_request", extra={
        "query": redact_pii(question),
        "retrieved_ids": [c.id for c in chunks],
        "retrieved_scores": [c.score for c in chunks],
        "prompt_template_version": "v3",
        "answer": answer,
        "model": model_meta.name,
        "tokens": model_meta.token_count,
    })

# every field traces back to a stage — if the answer is wrong,
# you can now tell whether retrieval, prompting, or generation caused it`,
      }}
      productionInsight="Logging a hash or version identifier for the prompt template, rather than always the full prompt text, keeps logs smaller while still letting you pin exactly which template version produced a given answer."
      commonMistake={<>Common mistake: logging the final answer but not the retrieved chunks that produced it. Without the chunks, a bad answer is undiagnosable after the fact — you can't tell whether retrieval found the wrong content or generation drifted from good content, which are two completely different fixes.</>}
      interviewQ="What's the minimum set of fields you'd log for every RAG request to make debugging feasible?"
      interviewA={<>Query text, the retrieved chunk ids and their scores, the prompt template version used, and the final answer with basic model metadata (model name, token counts). That's enough to reconstruct which stage — retrieval, prompting, or generation — is responsible for any given bad answer, without logging every full prompt verbatim.</>}
      quiz={{
        question: "Why is logging the retrieved chunks, not just the final answer, essential for debugging RAG systems?",
        options: [
          "It makes the logs load faster",
          "A bad answer could stem from bad retrieval, bad generation, or both — without the chunks, that's undiagnosable",
          "It's required by most cloud providers' terms of service",
        ],
        correct: 1,
        explain: "The final answer alone doesn't tell you whether the problem was upstream (wrong chunks retrieved) or downstream (right chunks, but generation drifted from them) — the retrieved chunks are the one piece of evidence that lets you tell those two failure modes apart.",
      }}
      summaryPoints={[
        "Good RAG logging captures the full causal chain — query, retrieved chunks and scores, prompt version, and answer — not just the outcome.",
        "The retrieved chunks specifically are what let you tell a retrieval failure apart from a generation failure after the fact.",
        "PII redaction and prompt-version hashing keep logs safe and compact without sacrificing debuggability.",
      ]}
      transition="Logging a single request is necessary but not sufficient — tracing follows that request's full path across every service it touched, with timing attached."
      prev={{ id: "monitoring", title: "Monitoring" }}
      next={{ id: "tracing", title: "Tracing" }}
    />
  );
}
