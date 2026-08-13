import { ProductionChapterTemplate } from "./ProductionChapterTemplate";

const METRICS = [
  { label: "Retrieval hit rate", value: "94%", col: "#3b82f6", note: "% queries where retrieval returned something above a relevance threshold" },
  { label: "Cost per query", value: "$0.014", col: "#f59e0b", note: "embedding + retrieval + generation, blended" },
  { label: "P95 latency by stage", value: "retrieve 80ms / gen 1.2s", col: "#8b5cf6", note: "not just end-to-end — per stage" },
  { label: "Hallucination rate", value: "2.1%", col: "#ef4444", note: "sampled, judged against retrieved context" },
];

/* ── CHAPTER 60 — MONITORING ────────────────────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.59 */
export function MonitoringSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="60" id="monitoring" name="Monitoring" time="10 min" color="#f59e0b"
      depends={[{ id: "kubernetes-for-rag", label: "Kubernetes for RAG Systems" }]}
      goals={[
        "Name the RAG-specific metrics worth tracking beyond generic uptime and latency",
        "Understand why a RAG system can fail silently while every infrastructure metric stays green",
        "Set up alerting on the metrics that actually predict user-facing quality problems",
      ]}
      intro="Generic infrastructure monitoring — uptime, request latency, error rate — tells you the service is running. It says nothing about whether the answers it's producing are any good, which is exactly the failure mode a RAG system is most prone to: staying fully 'healthy' by every infra metric while quietly getting worse."
      diagram={
        <div className="glass rounded-2xl p-5 my-8 not-prose" role="img"
          aria-label="Four RAG-specific metrics: retrieval hit rate 94%, cost per query $0.014, P95 latency by stage (retrieve 80ms, generate 1.2s), and hallucination rate 2.1%.">
          <div className="grid sm:grid-cols-2 gap-3">
            {METRICS.map((m) => (
              <div key={m.label} className="rounded-xl p-4" style={{ background: `${m.col}12`, border: `1px solid ${m.col}30` }}>
                <div className="mono text-xs text-slate-400">{m.label}</div>
                <div className="text-xl font-bold mt-1" style={{ color: m.col }}>{m.value}</div>
                <div className="text-[11px] text-slate-500 mt-1">{m.note}</div>
              </div>
            ))}
          </div>
        </div>
      }
      code={{
        filename: "metrics.py",
        execution: "illustrative",
        snippet: `def instrument_request(question, chunks, answer, timings):
    metrics.record("retrieval_hit_rate", 1 if chunks else 0)
    metrics.record("cost_per_query", estimate_cost(chunks, answer))
    metrics.record("latency_retrieve_ms", timings["retrieve"])
    metrics.record("latency_generate_ms", timings["generate"])

    if should_sample():   # not every request — hallucination checks cost a model call
        faithful = judge_model.check(answer, chunks)
        metrics.record("hallucination_rate", 0 if faithful else 1)`,
      }}
      productionInsight="Hallucination-rate monitoring has to be sampled, not run on every request — it costs an extra model call to judge faithfulness, so the practical approach checks a statistically meaningful sample rather than every single response."
      commonMistake={<>Common mistake: monitoring only uptime and API latency and missing retrieval-quality degradation entirely. A vector index that's slowly drifting stale, or a retrieval hit rate quietly dropping, produces no error, no downtime, and no latency spike — the system looks perfectly healthy while the answers it gives get worse.</>}
      interviewQ="What metric would catch a silent degradation in retrieval quality that uptime monitoring would miss?"
      interviewA={<>Retrieval hit rate (the percentage of queries where retrieval returns anything above a relevance threshold) or a sampled hallucination/faithfulness rate — both can decline steadily while the service stays fully up, fast, and error-free by every infrastructure metric, which is exactly the blind spot generic monitoring has for a RAG system specifically.</>}
      quiz={{
        question: "Name two RAG-specific metrics worth monitoring beyond generic API latency and uptime.",
        options: [
          "Retrieval hit rate and cost per query",
          "CPU temperature and disk fragmentation",
          "Number of Git commits and lines of code",
        ],
        correct: 0,
        explain: "Retrieval hit rate and cost per query (along with sampled hallucination rate and per-stage latency) are the metrics that actually reflect whether a RAG system's answers are good and affordable — none of which generic infra monitoring captures.",
      }}
      summaryPoints={[
        "RAG systems fail quietly — retrieval quality can degrade with no error, no downtime, and no latency spike to flag it.",
        "Retrieval hit rate, cost per query, per-stage latency, and sampled hallucination rate are the metrics that actually predict answer quality.",
        "Hallucination-rate checks cost a model call and should be sampled, not run on every single request.",
      ]}
      transition="Monitoring tells you something is wrong. Logging is what lets you find out why, once it has."
      prev={{ id: "kubernetes-for-rag", title: "Kubernetes for RAG Systems" }}
      next={{ title: "Logging", comingSoon: true }}
    />
  );
}
