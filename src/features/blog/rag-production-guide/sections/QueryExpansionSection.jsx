import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { QueryBranchDiagram } from "../components/QueryBranchDiagram";

/* ── CHAPTER 39 — QUERY EXPANSION ───────────────────────────
   Part VI · Advanced Retrieval · Advanced · 9 min · depends on Ch.38 */
export function QueryExpansionSection({ go }) {
  return (
    <>
      <ChapterHeader num="39" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="9 min"
        depends={[{ id: "metadata-filtering", label: "Metadata Filtering" }]} go={go} color="#10b981" />
      <h2 id="query-expansion">Query Expansion</h2>

      <LearningGoalCard goals={[
        "Explain why a user's literal query wording isn't always the best search input",
        "Distinguish query rewriting, multi-query expansion, and query decomposition",
        "Know the real cost query expansion trades against its recall benefit",
      ]} />

      <p>
        Everything through Chapter 38 improved what happens to a query once it's fixed. This chapter questions that premise: what if the query itself, exactly as the user typed it, isn't the best thing to search with?
      </p>

      <h3>Users don't write great search queries</h3>
      <p>
        A user might type "money back" when the relevant document says "refund policy." They might ask one broad question that's actually three narrower ones bundled together. They might use casual phrasing that shares little vocabulary with formally-written source documents. Query expansion uses the language model itself, before retrieval runs, to bridge these gaps.
      </p>
      <p>
        <strong>Query rewriting</strong> asks the model to restate the query more precisely or formally. <strong>Multi-query expansion</strong> generates several different phrasings of the same underlying question and retrieves for all of them, merging results (Chapter 37's fusion techniques apply directly here). <strong>Query decomposition</strong> breaks one complex question into several simpler sub-questions, each retrieved separately — useful when a single query is actually bundling multiple distinct information needs.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <QueryBranchDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="query_expansion.py"
        code={`def expand_query(question: str, n: int = 3) -> list[str]:
    prompt = f"""Generate {n} different phrasings of this question,
    varying vocabulary and specificity. One per line.

    Question: {question}"""
    variants = llm.generate(prompt).split("\\n")
    return [question] + variants   # always keep the original alongside the rewrites

all_results = [retrieve(q) for q in expand_query("how do I get my money back")]
merged = reciprocal_rank_fusion(*all_results)   # Ch.37`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: expanding a query into so many variants that retrieval latency and cost balloon for marginal recall gain — each variant is a full extra retrieval call. Two or three well-chosen variants usually capture most of the benefit; ten rarely does meaningfully better.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"When would you decompose a single user query into multiple sub-queries before retrieval?"</strong> When the question is actually bundling several distinct information needs — "compare the Pro and Enterprise plans' pricing and support SLAs" is really four separate lookups. Retrieving for the bundled question directly often returns chunks relevant to only part of it; decomposing first lets each sub-question retrieve its own precise, relevant context.
      </p>

      <Quiz
        question="Query expansion primarily targets which failure mode?"
        options={[
          "Slow vector database queries",
          "Under-specified or ambiguously worded queries missing relevant results",
          "Running out of storage space"
        ]}
        correct={1}
        explain="Query expansion exists because a user's literal wording isn't always the best search input — rewriting, multi-query variants, or decomposition all address the same underlying problem: the query as typed may retrieve worse results than a better-phrased or better-structured version of the same information need."
      />

      <SummaryCard points={[
        "A user's literal query wording isn't always the best search input — vocabulary mismatch and bundled questions both hurt naive retrieval.",
        "Rewriting, multi-query expansion, and decomposition are three distinct techniques for the same underlying problem, at increasing complexity.",
        "Each additional query variant is a full extra retrieval call — expansion has a real cost that should be weighed against its recall benefit.",
      ]} />

      <p>
        One specific, powerful form of query rewriting doesn't rewrite the query as a question at all — it imagines the answer first, and searches with that instead.
      </p>

      <ChapterPrevNext
        prev={{ id: "metadata-filtering", title: "Metadata Filtering" }}
        next={{ id: "hyde", title: "HyDE" }}
        go={go}
      />
    </>
  );
}
