import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FilterOrderDiagram } from "../components/FilterOrderDiagram";

/* ── CHAPTER 38 — METADATA FILTERING ────────────────────────
   Part VI · Advanced Retrieval · Advanced · 8 min · depends on Ch.37 */
export function MetadataFilteringSection({ go }) {
  return (
    <>
      <ChapterHeader num="38" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="8 min"
        depends={[{ id: "hybrid-search", label: "Hybrid Search" }]} go={go} color="#10b981" />
      <h2 id="metadata-filtering">Metadata Filtering</h2>

      <LearningGoalCard goals={[
        "Design a metadata schema that supports the filters your application actually needs",
        "Distinguish pre-filtering from post-filtering, and know why the difference matters",
        "Recognize metadata filtering as the mechanism permissions and multi-tenancy are built on later in this book",
      ]} />

      <p>
        Chapter 37 combined two ways of finding relevant documents. This chapter narrows the pool before either one runs at all — restricting eligibility by attribute, not content. Chapter 16 introduced metadata as something a vector store carries alongside each vector; this is what actually gets done with it.
      </p>

      <h3>Pre-filter, not post-filter</h3>
      <p>
        The order matters more than it looks. <strong>Pre-filtering</strong> narrows the eligible set before vector search runs — search only considers vectors that already pass the filter. <strong>Post-filtering</strong> runs vector search first across the entire index, then discards results that fail the filter afterward. The risk in post-filtering is concrete: if you ask for the top 10 results and 7 of them get discarded by the filter, you're left with 3 — or, in a worse case, the actually-most-relevant filtered result never made it into the initial top-10 at all, and was silently lost before the filter ever got a chance to keep it.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FilterOrderDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="metadata_filter.py"
        code={`# pre-filter — the filter narrows the search space before ranking happens
results = vector_store.query(
    vector=query_embedding,
    top_k=10,
    filter={"tenant_id": "acme-corp", "status": "published"},
)
# every one of the 10 results is guaranteed to match the filter —
# nothing relevant gets silently discarded after the fact`}
      />

      <p>
        A metadata schema worth designing up front usually includes: a source identifier (which document/system this chunk came from), a timestamp (for freshness filtering), and — critically, and covered properly when this book reaches production access control — an owner or permission scope. Retrofitting permission metadata onto an index that was never designed to carry it is a much harder migration than including it from the start.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: relying on post-filtering by default and only discovering the data-loss risk when a filtered query occasionally returns fewer results than expected, with no error to point at — the failure looks like "sometimes there just aren't enough results," not like a bug.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's the difference between pre-filtering and post-filtering in a vector search, and why does the choice matter?"</strong> Pre-filtering restricts the searchable set before ranking; post-filtering ranks everything first and discards non-matching results afterward. The choice matters because post-filtering can silently lose relevant results that fall outside the initial top-k before the filter ever gets applied — a failure mode with no error message, just quietly incomplete results.
      </p>

      <Quiz
        question="If you filter by date after retrieving the top-10 results, what risk are you taking on?"
        options={[
          "None — filtering order never matters",
          "Relevant results outside the initial top-10 get missed entirely",
          "The query becomes slower but otherwise unaffected"
        ]}
        correct={1}
        explain="This is post-filtering's core risk: a genuinely relevant, filter-matching document ranked 15th in the unfiltered search never even enters the top-10 that gets filtered — it's lost before the filter has a chance to keep it."
      />

      <SummaryCard points={[
        "Metadata filtering restricts eligibility by attribute (source, date, permission) rather than content.",
        "Pre-filtering (narrow first, then search) avoids a real data-loss risk that post-filtering (search first, discard after) carries.",
        "Designing permission metadata into the schema from the start avoids a much harder retrofit later — this book returns to it directly in the production access-control chapters.",
      ]} />

      <p>
        Filtering narrows scope by attribute. The next few chapters instead improve the query itself — starting with rewriting it before it ever reaches the index.
      </p>

      <ChapterPrevNext
        prev={{ id: "hybrid-search", title: "Hybrid Search" }}
        next={{ id: "query-expansion", title: "Query Expansion" }}
        go={go}
      />
    </>
  );
}
