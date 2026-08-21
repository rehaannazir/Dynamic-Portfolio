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

/* ── CHAPTER 84 — MEMORY SYSTEMS ────────────────────────────
   Part XI · Future of RAG · Intermediate · 8 min · depends on Ch.17, Ch.20 */
export function MemorySystemsSection({ go }) {
  return (
    <>
      <ChapterHeader num="84" part="Part XI — Future of RAG" difficulty="Intermediate" time="8 min"
        depends={[{ id: "retrieval", label: "Retrieval" }, { id: "grounding", label: "Grounding" }]} go={go} color="#818cf8" />
      <h2 id="memory-systems">Memory Systems</h2>

      <LearningGoalCard goals={[
        "Distinguish memory systems from RAG over a static corpus",
        "Identify the extra decision a memory system makes that static-corpus RAG doesn't",
        "See retrieval's core mechanism applied to a genuinely different, constantly-growing target",
      ]} />

      <p>
        Every chapter in this book retrieves from a corpus that exists before the query does — documents, indexed once, queried many times. Memory systems apply that same retrieval mechanism to a target that's still being written: a system's own record of its past interactions.
      </p>

      <h3>What to remember is its own decision</h3>
      <p>
        Static-corpus RAG never has to decide what belongs in the index — the documents are simply what they are. A memory system makes that decision at write time, every time: was this exchange worth remembering, and in what form? A raw conversation log is cheap to write but expensive to search well; a distilled summary is more useful to retrieve later but requires an extra step to produce. That write-time judgment call is the genuinely new problem memory systems add on top of everything Chapters 13-20 already solved for retrieval itself.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FlowDiagram
          steps={[
            { label: "Interaction happens", sub: "a turn in conversation", col: "#3b82f6" },
            { label: "Worth remembering?", sub: "the new decision", col: "#8b5cf6" },
            { label: "Write to memory", sub: "raw or distilled", col: "#f472b6" },
            { label: "Retrieve later", sub: "Ch.17's mechanism, reused", col: "#10b981" },
          ]}
          caption="Retrieval is unchanged from Part III. What's new is the write-time decision at the front."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="memory_write.py"
        code={`def maybe_remember(exchange):
    if llm.generate(f"Is this worth remembering long-term? YES/NO\\n\\n{exchange}") == "YES":
        summary = llm.generate(f"Distill the durable fact from this exchange: {exchange}")
        memory_store.upsert(embed(summary), metadata={"source": "conversation", "ts": now()})

# retrieval from memory_store at query time reuses Ch.17's retrieve() unchanged`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: conflating "a long conversation history" with "a memory system." Simply keeping every past turn in context (or re-embedding all of it) isn't a memory system — the defining feature is a deliberate write-time decision about what's worth keeping, not just accumulating everything by default.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How is a memory system architecturally different from RAG over a static document corpus?"</strong> The retrieval mechanism itself is identical — embed, search, return top-k. What's different is the write path: a memory system has to decide, at the moment each interaction happens, whether and how to record it, a decision static-corpus RAG never has to make because its documents already exist before any query arrives.
      </p>

      <Quiz
        question="What's the key extra decision a memory system has to make that static-corpus RAG doesn't?"
        options={["What embedding model to use", "What to write/remember in the first place, not just what to retrieve", "How many dimensions the vectors should have"]}
        correct={1}
        explain="Static-corpus RAG's documents already exist before any query — there's no write-time judgment call. A memory system has to decide, for every interaction, whether it's worth remembering and in what form, which is the genuinely new problem on top of retrieval it already inherits from Part III."
      />

      <SummaryCard points={[
        "Memory systems apply RAG's core retrieval mechanism to a constantly-growing target: a system's own interaction history.",
        "The genuinely new problem is the write-time decision — what's worth remembering — which static-corpus RAG never has to make.",
        "A long conversation history alone isn't a memory system; the deliberate write-time filtering is what makes it one.",
      ]}
      />

      <p>
        Graphs came up once already, as a specific technique. The field's bigger bet on graph-structured knowledge is worth revisiting as a trend, not just a technique.
      </p>

      <ChapterPrevNext
        prev={{ id: "retrieval-trends", title: "Retrieval Trends" }}
        next={{ id: "knowledge-graphs-future", title: "Knowledge Graphs: The Next Retrieval Substrate" }}
        go={go}
      />
    </>
  );
}
