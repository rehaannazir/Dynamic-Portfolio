import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { KeyTakeaways } from "../components/KeyTakeaways";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { TenantIsolationDiagram } from "../components/TenantIsolationDiagram";

/* ── CHAPTER 67 — MULTI-TENANT SYSTEMS ─────────────────────
   Part VIII · Production Engineering · Expert · 11 min · depends on Ch.38, Ch.66
   Closes Part VIII (Ch.54-67): KeyTakeaways + Part-boundary Quiz checkpoint, same pattern
   as Ch.20 and Ch.53. Not built on ProductionChapterTemplate — the capstone needs the
   KeyTakeaways slot the template doesn't have. */
export function MultiTenantSystemsSection({ go }) {
  return (
    <>
      <ChapterHeader num="67" part="Part VIII — Production Engineering" difficulty="Expert" time="11 min"
        depends={[
          { id: "metadata-filtering", label: "Metadata Filtering" },
          { id: "security", label: "Security" },
        ]} go={go} color="#f59e0b" />
      <h2 id="multi-tenant-systems">Multi-Tenant Systems</h2>

      <LearningGoalCard goals={[
        "Turn Chapter 38's metadata filtering from a relevance feature into a security boundary",
        "Compare shared-index-with-filter against per-tenant-index isolation architectures",
        "Explain why pre-filtering by permission is safer than post-filtering",
      ]} />

      <p>
        Chapter 38 covered metadata filtering as a relevance tool — narrowing results to a subset of documents. In a multi-tenant system, that same mechanism becomes something with real stakes: the boundary that keeps one customer's data from ever reaching another customer's query.
      </p>

      <h3>Two architectures, one trade-off</h3>
      <p>
        A <strong>shared index with filtering</strong> stores every tenant's data together, adding a mandatory <code>tenant_id</code> filter to every single query. It's cheaper to operate — one index, one set of infrastructure — but a bug in the filtering logic is a cross-tenant data leak, not a degraded-relevance problem. A <strong>per-tenant index</strong> gives each tenant fully separate storage, with isolation guaranteed by construction rather than by a filter that has to be applied correctly every time. It costs more to operate at scale — more indexes to manage, provision, and keep healthy.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <TenantIsolationDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="tenant_filter.py"
        code={`def retrieve_for_tenant(query, tenant_id, top_k=5):
    return vector_store.query(
        vector=embed(query),
        top_k=top_k,
        filter={"tenant_id": tenant_id},   # applied BEFORE search runs, not after
    )

# pre-filtering means the index only ever considers this tenant's vectors —
# a bug here fails closed (returns nothing), not open (leaks another tenant's data)`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: relying on post-retrieval filtering for permissions instead of pre-filtering. If the tenant filter is applied after search finds its top-k, a document a tenant shouldn't see could still occupy one of those k slots — displacing a document they should see — before ever getting filtered out, or worse, leak through entirely if the post-filter step has a bug.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why is pre-filtering by permission safer than post-filtering in a multi-tenant RAG system?"</strong> Pre-filtering restricts what the index even considers before ranking happens, so a filtering bug fails closed — the query returns nothing rather than someone else's data. Post-filtering runs the search first and removes disallowed results afterward, which means a bug in that later step can let unauthorized content through after it already influenced or occupied a result slot.
      </p>

      <Quiz
        question="What are the two main architectural options for tenant isolation in a shared RAG system?"
        options={[
          "Faster hardware and slower hardware",
          "Shared index with metadata filtering, or fully separate per-tenant indexes",
          "SQL and NoSQL databases",
        ]}
        correct={1}
        explain="These are the two real options: one shared index with a mandatory tenant filter on every query (cheaper, filter-dependent), or fully separate indexes per tenant (isolation by construction, more operational overhead)."
      />

      <KeyTakeaways go={go} part="Part VIII" items={[
        { id: "fastapi-for-rag", text: "FastAPI for RAG Services (Ch.54): RAG-specific request handling and streaming, not a generic API tutorial." },
        { id: "langchain-in-production", text: "LangChain in Production (Ch.55): chain composition trades debugging depth for iteration speed." },
        { id: "llamaindex-in-production", text: "LlamaIndex in Production (Ch.56): indexing-first, versus LangChain's orchestration-first approach." },
        { id: "async-pipelines", text: "Async Pipelines (Ch.57): RAG is I/O-bound, making async the highest-leverage performance change before touching infra." },
        { id: "docker-for-rag", text: "Docker for RAG Systems (Ch.58): large model artifacts and local/production parity are the RAG-specific challenges." },
        { id: "kubernetes-for-rag", text: "Kubernetes for RAG Systems (Ch.59): the vector database needs a StatefulSet, not a Deployment." },
        { id: "monitoring", text: "Monitoring (Ch.60): RAG systems fail silently — retrieval hit rate and hallucination rate catch what uptime can't." },
        { id: "logging", text: "Logging (Ch.61): capture the full causal chain — chunks and scores, not just the final answer." },
        { id: "tracing", text: "Tracing (Ch.62): per-stage spans reveal where time actually goes, which aggregate latency can't." },
        { id: "cicd-for-rag", text: "CI/CD for RAG (Ch.63): an eval gate catches answer-quality regressions that unit tests structurally can't." },
        { id: "caching", text: "Caching (Ch.64): embedding and semantic response caching target different, expensive pipeline stages." },
        { id: "scaling", text: "Scaling (Ch.65): the API layer scales easily; the vector database needs deliberate sharding and replicas." },
        { id: "security", text: "Security (Ch.66): retrieved content is untrusted input — indirect prompt injection is RAG's distinctive risk." },
      ]} />

      <SummaryCard points={[
        "Metadata filtering becomes a security boundary in a multi-tenant system, not just a relevance tool.",
        "Shared-index-with-filter is cheaper but filter-dependent; per-tenant-index is isolated by construction but costs more to operate.",
        "Pre-filtering fails closed on a bug; post-filtering can let unauthorized content through after it's already influenced results.",
      ]} />

      <p>
        That closes Part VIII — you now have a system that can actually survive real users, real scale, and real attackers, not just answer questions correctly in a demo. Part IX asks the question that should have been there from the start: how do you actually know if any of this is working? It starts with the most basic retrieval metric of all.
      </p>

      <ChapterPrevNext
        prev={{ id: "security", title: "Security" }}
        next={{ id: "precision", title: "Precision" }}
        go={go}
      />
    </>
  );
}
