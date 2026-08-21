import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { References } from "../components/References";
import { ChapterPrevNext } from "../components/ChapterPrevNext";

/* ── CHAPTER 87 — EMERGING RESEARCH ────────────────────────
   Part XI · Future of RAG · Intermediate · 8 min · closes the entire 87-chapter book.
   Deliberately: no diagram, no Quiz component (the "quiz" is open-ended, not right/wrong),
   next={null} — there is genuinely nothing after this, unlike every other chapter's "coming
   soon" placeholder. This is the one chapter allowed to end without a next-chapter beat. */
export function EmergingResearchSection({ go }) {
  return (
    <>
      <ChapterHeader num="87" part="Part XI — Future of RAG" difficulty="Intermediate" time="8 min"
        depends={[{ id: "agentic-boundary", label: "Agentic AI and the Retrieval Boundary" }]} go={go} color="#818cf8" />
      <h2 id="emerging-research">Emerging Research</h2>

      <LearningGoalCard goals={[
        "Leave with a map of open questions, not a false sense that RAG is a finished subject",
        "Know where to keep watching after this book's specific techniques inevitably age",
        "Form your own opinion on at least one open problem in this field",
      ]} />

      <p>
        Eighty-six chapters gave you the complete, current state of the art — history, math, the full pipeline, every indexing algorithm and vector database worth knowing, advanced retrieval, agentic patterns, production engineering, rigorous evaluation, and six real projects synthesizing all of it. This closing chapter is an honest acknowledgment that "current" has an expiration date, and a pointer to where to keep watching once it does.
      </p>

      <h3>What isn't settled</h3>
      <p>
        Evaluation (Part IX) is still an open problem in a real sense — faithfulness and hallucination detection both lean on LLM judges whose own reliability is itself under active study, a foundation this book used throughout Part IX while being upfront that it isn't fully solid ground. Joint training of retriever and generator together, rather than composing two separately-trained systems the way this entire book did, remains an active research thread with real but still-emerging payoff. And the cost/quality frontier this book measured throughout Part VIII — cheaper models, smaller embeddings, tighter caching — keeps shifting fast enough that any specific number in this book will be stale before most readers finish it.
      </p>

      <p>
        None of that is a weakness in what you've learned. The architecture, the trade-offs, and the judgment this book built chapter by chapter are durable even as the specific tools around them change — that's the actual reason this book was organized around first-principles understanding instead of a framework's API reference.
      </p>

      <References items={[
        { label: "Lewis et al., \"Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks\"", detail: "arXiv:2005.11401, 2020 — where this book's whole subject began, first cited back in Chapter 4", href: "https://arxiv.org/abs/2005.11401" },
        { label: "Karpukhin et al., \"Dense Passage Retrieval for Open-Domain Question Answering\"", detail: "arXiv:2004.04906, 2020 — foundational dense retrieval work underlying Chapters 6-17" },
        { label: "Khattab & Zaharia, \"ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction\"", detail: "arXiv:2004.12832, 2020 — an early exploration of the bi-encoder/cross-encoder boundary Chapter 45 covered" },
        { label: "Edge et al., \"From Local to Global: A Graph RAG Approach to Query-Focused Summarization\"", detail: "arXiv:2404.16130, 2024 — the community-summarization approach Chapter 46 was built on" },
        { label: "Asai et al., \"Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection\"", detail: "arXiv:2310.11511, 2023 — the reflection-token framework Chapter 49 described" },
      ]} />

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's one open problem in RAG that you don't think has a satisfying answer yet?"</strong> There's no single correct response expected here — a strong answer names something specific and explains precisely why the current approaches fall short, the same way this chapter named LLM-judge reliability and joint retriever-generator training as open, rather than gesturing vaguely at "AI moving fast."
      </p>

      <div className="not-prose glass rounded-2xl p-5 my-8">
        <div className="text-sm font-medium text-white mb-2">One last question, with no right answer</div>
        <p className="text-sm text-slate-300 leading-relaxed">
          Unlike every quiz in the previous 86 chapters, this one has no correct option to select. Sit with it instead: what's one RAG research question you'd want answered in the next two years, and what would change about how you build if it were?
        </p>
      </div>

      <SummaryCard points={[
        "Evaluation reliability, joint retriever-generator training, and the shifting cost/quality frontier are all genuinely open, not settled.",
        "The architecture and judgment this book taught are durable even as the specific tools and numbers around them change.",
        "Watching primary research — not just tooling changelogs — is how the ideas in this book stay current after today.",
      ]}
      />

      <p>
        That's the whole guide — from a card catalog in 1876 to a production-grade, multi-tenant, agentic system, in 87 chapters. Thank you for reading all the way through.
      </p>

      <ChapterPrevNext
        prev={{ id: "agentic-boundary", title: "Agentic AI and the Retrieval Boundary" }}
        next={null}
        go={go}
      />
    </>
  );
}
