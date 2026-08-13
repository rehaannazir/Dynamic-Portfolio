import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { HydeFlowDiagram } from "../components/HydeFlowDiagram";

/* ── CHAPTER 40 — HYDE ──────────────────────────────────────
   Part VI · Advanced Retrieval · Advanced · 10 min · depends on Ch.39 */
export function HydeSection({ go }) {
  return (
    <>
      <ChapterHeader num="40" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="10 min"
        depends={[{ id: "query-expansion", label: "Query Expansion" }]} go={go} color="#10b981" />
      <h2 id="hyde">HyDE</h2>

      <LearningGoalCard goals={[
        "Explain the HyDE technique: embedding a hypothetical answer instead of the query itself",
        "Understand why answer-shaped text can embed closer to real answers than question-shaped text does",
        "Recognize when HyDE's core assumption breaks down",
      ]} />

      <p>
        Chapter 39 covered several ways to rewrite a query before retrieval. This chapter closes out that line of thinking with its most counterintuitive member — one that doesn't rewrite the query as a better question at all. It imagines the answer first, and searches with that instead.
      </p>

      <h3>Search with a fake answer</h3>
      <p>
        <strong>Hypothetical Document Embeddings</strong> (HyDE) works like this: given a user's question, ask an LLM to generate a plausible-sounding answer — with no requirement that it be factually correct, since it's never shown to the user. Embed that hypothetical answer, not the original question, and search with it. The trick works because of a real, exploitable property of embedding spaces: answers tend to embed closer to other answers than questions embed to their own answers. A fabricated-but-plausible answer, in embedding space, often lands nearer the real answer than the literal question ever would.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <HydeFlowDiagram />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="hyde.py"
        code={`def hyde_retrieve(question: str):
    hypothetical = llm.generate(
        f"Write a short, plausible-sounding answer to this question. "
        f"It's okay if it's not fully accurate — it will only be used "
        f"to guide a search, never shown to a user.\\n\\nQuestion: {question}"
    )
    hyde_vector = embedding_model.embed(hypothetical)   # embed the FAKE answer
    return vector_store.query(vector=hyde_vector, top_k=5)

# Compare against Ch.17's retrieve(), which embeds the raw question directly`}
      />

      <p>
        HyDE isn't universally better than standard retrieval — it depends on the model's hypothetical answer being at least directionally plausible. On queries where the model has genuinely no basis to guess (highly specific factual lookups outside anything like its training distribution), the fabricated answer can actively misdirect the search toward wrong-but-plausible-sounding territory instead of the real answer.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: applying HyDE universally instead of on the query types where it actually helps — general, conceptual questions where a model can generate a directionally correct hypothetical answer. On narrow factual lookups the model has no real basis for, HyDE's fabricated answer can misdirect retrieval rather than improve it.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why does embedding a hypothetical answer sometimes retrieve better results than embedding the question itself?"</strong> Questions and their answers often don't share much vocabulary or phrasing, but two answer-shaped pieces of text — even if one is fabricated — tend to be structurally and semantically closer in embedding space than a question is to its answer. HyDE exploits that gap by searching with something answer-shaped instead of question-shaped.
      </p>

      <Quiz
        question="HyDE embeds what, instead of the raw user query?"
        options={[
          "A summary of the entire document corpus",
          "An LLM-generated hypothetical answer to the query",
          "A random sample of previously retrieved chunks"
        ]}
        correct={1}
        explain="HyDE's whole mechanism is generating a plausible (not necessarily correct) hypothetical answer with an LLM, then embedding and searching with that instead of the literal question — exploiting the fact that answer-shaped text tends to embed closer to real answers."
      />

      <SummaryCard points={[
        "HyDE generates a hypothetical answer with an LLM and searches using its embedding, not the original question's.",
        "It works because answer-shaped text tends to embed closer to real answers than a question embeds to its own answer.",
        "It isn't universal — it depends on the model's hypothetical being directionally plausible, and can misdirect retrieval when it isn't.",
      ]} />

      <p>
        Query-side techniques improve what you search <em>with</em>. The next several chapters instead change what gets returned and how much of it — starting with retrieving small for precision, but generating from something larger.
      </p>

      <ChapterPrevNext
        prev={{ id: "query-expansion", title: "Query Expansion" }}
        next={{ id: "parent-document-retrieval", title: "Parent Document Retrieval" }}
        go={go}
      />
    </>
  );
}
