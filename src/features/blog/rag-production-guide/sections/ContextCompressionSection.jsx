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

/* ── CHAPTER 43 — CONTEXT COMPRESSION ──────────────────────
   Part VI · Advanced Retrieval · Advanced · 9 min · depends on Ch.18, Ch.20 */
export function ContextCompressionSection({ go }) {
  return (
    <>
      <ChapterHeader num="43" part="Part VI — Advanced Retrieval" difficulty="Advanced" time="9 min"
        depends={[{ id: "prompt-construction", label: "Prompt Construction" }, { id: "grounding", label: "Grounding" }]} go={go} color="#10b981" />
      <h2 id="context-compression">Context Compression</h2>

      <LearningGoalCard goals={[
        "Distinguish context compression from Chapter 11's context-window budgeting — a different, complementary tool",
        "Compare extractive and abstractive compression approaches",
        "Recognize the failure mode this technique trades against its space savings",
      ]} />

      <p>
        Every technique so far in this Part adds more to what gets indexed, expanded, or searched. This one does the opposite: it trims retrieved chunks down to what's actually load-bearing before they ever reach the prompt, inserted as a new stage between Chapter 17's retrieval and Chapter 18's prompt construction.
      </p>

      <h3>Trim before you prompt</h3>
      <p>
        Retrieved chunks — even good ones — often carry text irrelevant to the specific query, just because chunk boundaries don't perfectly align with what a question needs. <strong>Extractive compression</strong> pulls out only the sentences actually relevant to the query, discarding the rest of each chunk. <strong>Abstractive compression</strong> goes further, using a smaller model to summarize each chunk down to the facts that answer the query, in fewer words than the original. Either way, the prompt Chapter 18 assembles ends up denser — more signal per token, less padding.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FlowDiagram
          steps={[
            { label: "Retrieved chunks", sub: "Ch.17 output", col: "#3b82f6" },
            { label: "Compress", sub: "extractive or abstractive", col: "#8b5cf6" },
            { label: "Compressed context", sub: "denser, fewer tokens", col: "#10b981" },
            { label: "Prompt", sub: "Ch.18", col: "#f472b6" },
          ]}
          caption="A new stage spliced between retrieval and prompt construction — not a replacement for either."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="compress.py"
        code={`def compress_context(chunks, query, max_tokens=400):
    compressed = []
    for chunk in chunks:
        summary = llm.generate(
            f"Extract only the sentences relevant to this question. "
            f"Discard everything else.\\n\\nQuestion: {query}\\n\\nText: {chunk.text}"
        )
        compressed.append(summary)
    return "\\n\\n".join(compressed)[:max_tokens]

# feeds into Ch.18's build_prompt() in place of the raw chunk text`}
      />

      <p>
        This isn't free. Compression is itself a model call — added latency and cost per query — and it's a lossy operation. Push it too aggressively and the exact fact a user needed can be summarized away along with everything genuinely irrelevant, which is precisely the trade-off worth testing against a real evaluation set rather than assuming.
      </p>

      <Callout icon={X} color="#f59e0b">
        Common mistake: compressing so aggressively that the specific detail the user asked about gets discarded along with the filler — trading a context-window win for a correctness loss. Compression should be tuned and evaluated the same way chunk size and top_k are, not set once and trusted.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What's the risk of over-compressing retrieved context before generation?"</strong> The compression step itself can discard the exact detail a query needed, mistaking it for irrelevant padding — since compression is lossy and judged automatically, there's no guarantee it preserves what actually matters, only what looks statistically relevant to the compressing model.
      </p>

      <Quiz
        question="Context compression happens between which two pipeline stages?"
        options={["Chunking and embedding", "Retrieval and prompt construction", "Prompt construction and generation"]}
        correct={1}
        explain="Compression takes Chapter 17's retrieved chunks as input and produces denser context for Chapter 18's prompt construction to use — it's a new stage inserted between those two, not a replacement for either."
      />

      <SummaryCard points={[
        "Context compression trims retrieved chunks to their query-relevant content before prompting — extractive (pull out sentences) or abstractive (summarize).",
        "It's inserted as a new stage between retrieval and prompt construction, not a replacement for either.",
        "It costs an extra model call and is lossy — over-compression can discard the exact fact a query needed.",
      ]} />

      <p>
        Compression trims how much of each chunk survives. The next chapter decides which chunks deserve to survive at all — reordering, not just shrinking, what retrieval handed over.
      </p>

      <ChapterPrevNext
        prev={{ id: "multi-vector-retrieval", title: "Multi-Vector Retrieval" }}
        next={{ id: "reranking", title: "Re-ranking" }}
        go={go}
      />
    </>
  );
}
