import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FanOutDiagram } from "../components/FanOutDiagram";

/* ── CHAPTER 42 — MULTI-VECTOR RETRIEVAL ───────────────────
   Part VI · Advanced Retrieval · Advanced · 9 min · depends on Ch.6, Ch.41 */
export function MultiVectorRetrievalSection({ go }) {
  return (
    <>
      <ChapterHeader num="42" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="9 min"
        depends={[{ id: "embeddings", label: "Embeddings" }, { id: "parent-document-retrieval", label: "Parent Document Retrieval" }]} go={go} color="#10b981" />
      <h2 id="multi-vector-retrieval">Multi-Vector Retrieval</h2>

      <LearningGoalCard goals={[
        "Understand indexing one document under multiple embedding representations",
        "Name concrete representations worth adding beyond the raw chunk text",
        "Recognize the real cost this pattern trades against its retrievability gain",
      ]} />

      <p>
        Chapter 41 gave one document two representations — a small one for search, a large one for generation. Multi-vector retrieval takes the same idea further: instead of embedding a chunk exactly once, generate <em>several</em> different embeddings for it, each capturing a different angle a query might approach it from, all pointing back to the same underlying content.
      </p>

      <h3>More doors into the same room</h3>
      <p>
        A single embedding of raw chunk text is one specific view of that content. A <strong>summary embedding</strong> captures its gist, which can match broader queries the literal text wouldn't. A set of <strong>hypothetical-question embeddings</strong> — questions an LLM generates that this chunk would answer — matches queries phrased as questions more directly than the source text ever would, the same insight Chapter 40's HyDE ran in reverse. Index all of them, pointing at the same chunk, and a query has more chances to find its way in.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "One chunk", sub: "single piece of content", col: "#f472b6" }}
          branches={[
            { label: "Raw text vector", sub: "the literal content", col: "#3b82f6" },
            { label: "Summary vector", sub: "the gist, broader matches", col: "#8b5cf6" },
            { label: "Hypothetical-question vectors", sub: "questions this chunk answers", col: "#10b981" },
          ]}
          ariaLabel="One chunk indexed under three separate embedding representations: raw text, a summary, and a set of hypothetical questions it answers — all pointing back to the same chunk."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="multi_vector_index.py"
        code={`def index_multi_vector(chunk):
    representations = [
        chunk.text,
        summarize(chunk.text),
        *generate_hypothetical_questions(chunk.text, n=3),
    ]
    for rep in representations:
        vector_store.upsert(
            vector=embed(rep),
            metadata={"chunk_id": chunk.id},   # every representation points at the same content
        )

# a query matching ANY representation resolves back to the one chunk it describes`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: generating more representations than actually improve recall, without measuring the trade-off. Every extra representation is another embedding to generate, store, and index — real, recurring cost — for a benefit that should be validated against your own queries, not assumed.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's an example of a second embedding representation you might generate for a document, beyond its raw text?"</strong> A summary embedding, which can match broader or more abstract queries the literal chunk text wouldn't score well against, or a set of hypothetical questions the chunk answers, which matches question-phrased queries more directly — the same underlying insight HyDE uses, applied at index time instead of query time.
      </p>

      <Quiz
        question="In multi-vector retrieval, how many vectors does a single document typically get indexed as?"
        options={["Exactly one, always", "More than one — multiple representations pointing at the same content", "Zero — only queries are embedded"]}
        correct={1}
        explain="The defining idea is indexing several different embedding representations of the same underlying content, so a query has more than one way to find its way to the right chunk."
      />

      <SummaryCard points={[
        "Multi-vector retrieval indexes a chunk under several embedding representations — raw text, summary, hypothetical questions — all pointing at the same content.",
        "Each extra representation is a different 'door' a query might approach through, improving recall on queries the literal text alone wouldn't match.",
        "Each representation also costs real, recurring storage and compute — a trade-off worth measuring, not assuming.",
      ]} />

      <p>
        So far, every advanced retrieval technique in this Part has added more to what gets indexed or searched. The next one does the opposite — trimming what retrieval hands to the model down to what's actually load-bearing.
      </p>

      <ChapterPrevNext
        prev={{ id: "parent-document-retrieval", title: "Parent Document Retrieval" }}
        next={{ id: "context-compression", title: "Context Compression" }}
        go={go}
      />
    </>
  );
}
