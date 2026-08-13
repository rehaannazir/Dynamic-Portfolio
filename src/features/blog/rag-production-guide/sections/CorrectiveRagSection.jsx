import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 48 — CORRECTIVE RAG (CRAG) ────────────────────
   Part VII · Advanced RAG · Expert · 11 min · depends on Ch.39, Ch.47 */
export function CorrectiveRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="48" part="Part VII — Advanced RAG" difficulty="Expert" time="11 min"
        depends={[{ id: "query-expansion", label: "Query Expansion" }, { id: "agentic-rag", label: "Agentic RAG" }]} go={go} color="#fb923c" />
      <h2 id="corrective-rag">Corrective RAG</h2>

      <LearningGoalCard goals={[
        "Understand retrieval self-assessment: grading what came back before trusting it",
        "Name the fallback strategies a corrective system reaches for on a low grade",
        "Recognize the specific circularity risk in how retrieval quality gets graded",
      ]} />

      <p>
        Every technique so far assumes retrieval, once it happens, is trustworthy. <strong>Corrective RAG</strong> (CRAG) adds a self-check most pipelines skip entirely: grade the retrieved documents before generating from them, and have a real fallback ready when the grade comes back poor.
      </p>

      <h3>Grade first, generate second</h3>
      <p>
        After retrieval, a lightweight evaluator — often a smaller, cheaper model than the main generator — scores whether the retrieved documents are actually relevant to the query. A high grade proceeds straight to generation as normal. A low grade triggers a fallback: rewrite the query and retrieve again (Chapter 39's territory), broaden the search, or in some implementations fall back to a live web search when the internal corpus simply doesn't have the answer. The point isn't catching every bad retrieval — it's catching the common, correctable cases before they become a confidently wrong answer.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FlowDiagram
          steps={[
            { label: "Retrieve", sub: "Ch.17", col: "#3b82f6" },
            { label: "Grade", sub: "relevant enough?", col: "#8b5cf6" },
            { label: "Correct if needed", sub: "rewrite + retry, or fallback", col: "#f472b6" },
            { label: "Generate", sub: "Ch.19", col: "#10b981" },
          ]}
          caption="The grading step is what CRAG adds on top of the standard pipeline — everything else is unchanged."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="crag.py"
        code={`def corrective_retrieve(query, grade_threshold=0.6):
    docs = retrieve(query)
    grade = grader_model.score_relevance(query, docs)

    if grade >= grade_threshold:
        return docs
    # low grade — correct instead of proceeding blindly
    rewritten = llm.generate(f"Rewrite this query to be more specific: {query}")
    return retrieve(rewritten, top_k=10)   # wider net on the retry`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: grading retrieval quality with the same weak signal that caused the bad retrieval in the first place — reusing an uncalibrated similarity score as the sole grading signal doesn't add real information. A meaningfully independent grader (a different model, or one specifically trained/prompted for relevance judgment) is what makes the grade trustworthy.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How does Corrective RAG decide that a retrieval attempt failed, and what does it do next?"</strong> A separate grading step scores the retrieved documents' relevance to the query, independent of the retrieval mechanism itself; a low score triggers a fallback — query rewriting and retry, a broader search, or an external source — rather than proceeding to generate from documents already flagged as likely irrelevant.
      </p>

      <Quiz
        question="What triggers CRAG's fallback/correction step?"
        options={["The user explicitly requesting a retry", "A low relevance grade on the initially retrieved documents", "The vector database running out of storage"]}
        correct={1}
        explain="CRAG's defining addition is a grading step immediately after retrieval — a low grade on the retrieved documents' relevance is what triggers the fallback (rewrite-and-retry, broaden, or fall back to another source), before generation ever happens."
      />

      <SummaryCard points={[
        "CRAG adds a grading step after retrieval, scoring whether the retrieved documents are actually relevant before generating from them.",
        "A low grade triggers a fallback — query rewriting, broader search, or an external source — instead of generating blindly.",
        "The grader must be meaningfully independent of the retrieval mechanism, or it just re-confirms the same failure it's supposed to catch.",
      ]} />

      <p>
        CRAG grades retrieval. The next technique pushes self-critique one step further — grading the model's own generated answer, not just what it was given to work with.
      </p>

      <ChapterPrevNext
        prev={{ id: "agentic-rag", title: "Agentic RAG" }}
        next={{ id: "self-rag", title: "Self-RAG" }}
        go={go}
      />
    </>
  );
}
