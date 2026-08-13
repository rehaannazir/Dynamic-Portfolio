import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { LoopDiagram } from "../components/LoopDiagram";

/* ── CHAPTER 51 — MULTI-HOP RETRIEVAL ──────────────────────
   Part VII · Advanced RAG · Expert · 11 min · depends on Ch.39, Ch.47 */
export function MultiHopRetrievalSection({ go }) {
  return (
    <>
      <ChapterHeader num="51" part="Part VII — Advanced RAG" difficulty="Expert" time="11 min"
        depends={[{ id: "query-expansion", label: "Query Expansion" }, { id: "agentic-rag", label: "Agentic RAG" }]} go={go} color="#fb923c" />
      <h2 id="multi-hop-retrieval">Multi-Hop Retrieval</h2>

      <LearningGoalCard goals={[
        "Identify questions that structurally cannot be answered by one retrieval pass",
        "Implement an iterative retrieval loop where each hop's result shapes the next hop's query",
        "Distinguish genuinely multi-hop questions from ones that just need expanded single-pass retrieval",
      ]} />

      <p>
        "What's Acme's cancellation policy?" is one retrieval away from its answer. "What's the cancellation policy for the plan the CEO of Acme's biggest customer is on?" is not — answering it requires finding the customer, then finding which plan they're on, then finding that plan's cancellation policy. No single retrieval pass, however well-queried, can jump straight from the question to the answer. That's a genuinely multi-hop question, and it needs a genuinely different retrieval shape.
      </p>

      <h3>Each hop informs the next</h3>
      <p>
        Multi-hop retrieval runs retrieval in a loop where the output of one hop becomes the input to constructing the next hop's query. Retrieve to find Acme's biggest customer; use that answer to retrieve which plan they're on; use <em>that</em> answer to retrieve the cancellation policy for that specific plan. Each step depends on the previous one's result in a way Chapter 39's query expansion — which rewrites the original question, not a follow-up — doesn't capture.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <LoopDiagram
          steps={[
            { label: "Retrieve", sub: "using the current sub-question", col: "#3b82f6" },
            { label: "Extract fact", sub: "from what came back", col: "#8b5cf6" },
            { label: "Form next sub-question", sub: "using that fact", col: "#f472b6" },
          ]}
          loopLabel="original question still not fully answered"
          exitLabel="the chain of facts found so far answers the original question"
          ariaLabel="Multi-hop retrieval loop: retrieve using the current sub-question, extract a fact from the result, form the next sub-question using that fact, looping until the original question is answered."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="multi_hop.py"
        code={`def multi_hop_answer(question, max_hops=3):
    current_query = question
    facts = []
    for _ in range(max_hops):
        result = retrieve(current_query)
        fact = llm.extract_fact(result, current_query)
        facts.append(fact)

        next_query = llm.generate(
            f"Given what we now know: {facts}\\n"
            f"What's the next thing we still need to find to answer: {question}"
        )
        if next_query == "DONE":
            break
        current_query = next_query
    return llm.generate(f"Answer using these facts: {facts}\\n\\nQuestion: {question}")`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: treating a genuinely multi-hop question as if Chapter 39's query expansion — several rewrites of the <em>same</em> original question — could answer it. Expansion helps when the right phrasing is unclear; it doesn't help when the answer to hop one is a precondition for even knowing what hop two should ask.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"Give an example of a question that requires multi-hop retrieval, and explain why one retrieval pass can't answer it."</strong> "What's the cancellation policy for the plan Acme's biggest customer is on?" — answering it requires first finding who that customer is, then finding their plan, then finding that plan's policy. Each fact is a precondition for forming the next query; no single retrieval call can search for something that depends on information the system doesn't have yet.
      </p>

      <Quiz
        question="What structurally distinguishes a multi-hop question from a merely complex one?"
        options={[
          "It contains more words",
          "Answering it requires a fact found in one retrieval step to inform the query of the next step",
          "It always requires GraphRAG specifically",
        ]}
        correct={1}
        explain="The defining structural property is sequential dependency: the query for hop two literally can't be formed until hop one's result is known. That's different from a question that's merely hard or long, which a single well-formed retrieval pass can often still resolve."
      />

      <SummaryCard points={[
        "Multi-hop questions require a fact found at one retrieval step to shape the query at the next — no single pass can reach the answer.",
        "The loop retrieves, extracts a fact, forms the next sub-question from that fact, and repeats until the original question is answered.",
        "It's structurally different from query expansion, which rewrites the same original question rather than chaining dependent sub-questions.",
      ]} />

      <p>
        Every technique in this Part so far assumes context windows are the scarce resource worth protecting. The next chapter asks what changes once that constraint genuinely loosens.
      </p>

      <ChapterPrevNext
        prev={{ id: "adaptive-rag", title: "Adaptive RAG" }}
        next={{ id: "long-context-rag", title: "Long-Context RAG" }}
        go={go}
      />
    </>
  );
}
