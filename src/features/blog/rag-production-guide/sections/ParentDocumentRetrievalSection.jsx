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

/* ── CHAPTER 41 — PARENT DOCUMENT RETRIEVAL ────────────────
   Part VI · Advanced Retrieval · Advanced · 9 min · depends on Ch.14, Ch.17 */
export function ParentDocumentRetrievalSection({ go }) {
  return (
    <>
      <ChapterHeader num="41" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="9 min"
        depends={[{ id: "chunking", label: "Chunking" }, { id: "retrieval", label: "Retrieval" }]} go={go} color="#10b981" />
      <h2 id="parent-document-retrieval">Parent Document Retrieval</h2>

      <LearningGoalCard goals={[
        "Explain why searching small chunks and generating from large chunks aren't in conflict",
        "Implement a parent-child chunk mapping that returns full context on a small-chunk hit",
        "Recognize this as the resolution to a real tension left open in Chapter 14",
      ]} />

      <p>
        Chapter 14 left a tension unresolved on purpose: small chunks retrieve more precisely, large chunks generate more coherently, and chunk size forces you to pick one trade-off. Parent document retrieval is the realization that you don't actually have to choose — you can search over one representation and generate from another.
      </p>

      <h3>Index small, return large</h3>
      <p>
        Split each document into small child chunks — a sentence or two — and embed and index each one individually, so search stays precise. But each child chunk also carries a pointer back to its <strong>parent</strong>: the full paragraph or section it came from. When a child chunk scores as a hit, don't hand that tiny fragment to the model — look up and return its parent instead, giving the generation step the surrounding context the search step didn't need.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "Parent chunk", sub: "full section, generation reads this", col: "#f472b6" }}
          branches={[
            { label: "Child 1", sub: "embedded + searched", col: "#8b5cf6" },
            { label: "Child 2", sub: "embedded + searched", col: "#8b5cf6" },
            { label: "Child 3", sub: "embedded + searched", col: "#8b5cf6" },
          ]}
          ariaLabel="A parent chunk splits into three small child chunks, each independently embedded and searched; a hit on any child returns the shared parent instead of the fragment itself."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="parent_retriever.py"
        code={`def index_with_parents(document, parent_size=800, child_size=150):
    parents = split(document, size=parent_size)
    for parent in parents:
        children = split(parent.text, size=child_size)
        for child in children:
            vector_store.upsert(
                vector=embed(child.text),
                metadata={"parent_id": parent.id},   # the pointer back
            )
        parent_store.save(parent.id, parent.text)     # parents kept separately, not embedded

def retrieve(query, top_k=5):
    hits = vector_store.query(embed(query), top_k=top_k)
    parent_ids = {h.metadata["parent_id"] for h in hits}      # dedupe — several children can share one parent
    return [parent_store.get(pid) for pid in parent_ids]`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: retrieving small chunks for precision and then feeding only those small, context-poor fragments straight to the model — skipping the parent lookup that's the entire point of this pattern. Without it, you've paid the complexity cost of two chunk sizes and kept none of the benefit.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Why might you deliberately search over smaller chunks than you generate answers from?"</strong> Because precision and coherence want opposite chunk sizes: small chunks make similarity search sharper (less unrelated text diluting the match), while larger chunks give the model more surrounding context to generate a coherent answer from. Indexing small and returning large lets you optimize each side independently instead of compromising on one chunk size for both jobs.
      </p>

      <Quiz
        question="Parent document retrieval optimizes precision at search time and ___ at generation time."
        options={["cost", "context / completeness", "embedding dimensionality"]}
        correct={1}
        explain="Small child chunks keep the search step sharp and precise; returning the larger parent on a hit gives the generation step the surrounding context a tiny fragment alone wouldn't provide."
      />

      <SummaryCard points={[
        "Small child chunks are embedded and searched for precision; each carries a pointer to a larger parent chunk.",
        "A hit on a child returns its parent, not the fragment itself — resolving Chapter 14's chunk-size trade-off by using two sizes at once.",
        "The pattern only works if the parent lookup actually happens — skipping it defeats the entire point.",
      ]} />

      <p>
        Parent retrieval gives one logical piece of content two representations: a small one for search, a large one for generation. The next chapter generalizes that idea further — indexing a document under several representations at once, not just two.
      </p>

      <ChapterPrevNext
        prev={{ id: "hyde", title: "HyDE" }}
        next={{ id: "multi-vector-retrieval", title: "Multi-Vector Retrieval" }}
        go={go}
      />
    </>
  );
}
