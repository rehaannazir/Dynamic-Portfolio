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

/* ── CHAPTER 47 — AGENTIC RAG ───────────────────────────────
   Part VII · Advanced RAG · Expert · 12 min · depends on Ch.17, Ch.20 */
export function AgenticRagSection({ go }) {
  return (
    <>
      <ChapterHeader num="47" part="Part VII — Advanced RAG" difficulty="Expert" time="12 min"
        depends={[{ id: "retrieval", label: "Retrieval" }, { id: "grounding", label: "Grounding" }]} go={go} color="#fb923c" />
      <h2 id="agentic-rag">Agentic RAG</h2>

      <LearningGoalCard goals={[
        "Understand retrieval reframed as a tool call the model decides to make, not a fixed pipeline step",
        "Implement a minimal agentic retrieval loop with a real stopping condition",
        "Recognize why the absence of a stopping condition is the single most dangerous failure mode here",
      ]} />

      <p>
        Every pipeline through Chapter 20 retrieves exactly once, unconditionally, before generating. Agentic RAG removes that assumption: retrieval becomes a <strong>tool</strong> the model can call, zero, one, or several times, deciding for itself whether it has enough to answer or needs to look again.
      </p>

      <h3>Retrieval as a decision, not a step</h3>
      <p>
        Instead of a fixed <code>retrieve → prompt → generate</code> pipeline, the model runs in a reasoning loop: given the question, it decides whether to call the retrieval tool, examines what comes back, and either answers or retrieves again with a refined query. This is strictly more capable than a fixed pipeline — it can pursue multi-part questions, recover from a bad first search, or skip retrieval entirely on questions that don't need it. It's also strictly harder to bound: nothing stops the loop from running unless you explicitly build something that does.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <LoopDiagram
          steps={[
            { label: "Reason", sub: "does the model need more info?", col: "#3b82f6" },
            { label: "Retrieve", sub: "tool call, Ch.17", col: "#8b5cf6" },
            { label: "Evaluate", sub: "is this enough to answer?", col: "#f472b6" },
          ]}
          loopLabel="not enough information yet"
          exitLabel="the model decides it has enough to answer, or a max-iteration limit is hit"
          ariaLabel="Agentic retrieval loop: reason about whether more information is needed, retrieve via tool call, evaluate whether the result is sufficient, looping back to reason if not, exiting when the model has enough or a maximum iteration limit is reached."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="agentic_loop.py"
        code={`def agentic_answer(question, max_iterations=4):
    history = [{"role": "user", "content": question}]
    for _ in range(max_iterations):                      # hard stop — never optional
        response = llm.generate(history, tools=[retrieve_tool])
        if response.tool_call is None:
            return response.text                          # model decided it has enough
        result = retrieve(response.tool_call.query)
        history.append({"role": "tool", "content": result})
    return "I wasn't able to find a confident answer."     # graceful exit, not a silent failure`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: shipping an agentic retrieval loop with no maximum-iteration stopping condition, or a poorly designed one. Without a hard limit, a confused model can retrieve indefinitely — burning latency and cost on every request with no upper bound, which is a production incident waiting to happen, not a theoretical risk.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What could go wrong if an agentic RAG loop has no maximum-iteration stopping condition?"</strong> A model that keeps deciding it needs more information can retrieve indefinitely, with no upper bound on latency or cost per request — the failure mode isn't a wrong answer, it's a request that never resolves, or resolves only after burning far more compute than the question warranted.
      </p>

      <Quiz
        question="In agentic RAG, who or what decides whether to retrieve again?"
        options={["A fixed schedule set at pipeline design time", "The model itself, via tool-calling and reasoning", "The vector database's index size"]}
        correct={1}
        explain="The defining shift of agentic RAG is that retrieval stops being a fixed pipeline step and becomes a tool call the model chooses to make — zero, one, or several times — based on its own reasoning about whether it has enough to answer."
      />

      <SummaryCard points={[
        "Agentic RAG turns retrieval into a tool call the model decides to make, rather than a fixed, unconditional pipeline step.",
        "This is strictly more capable — it can handle multi-part questions and recover from bad searches — and strictly less bounded.",
        "A hard maximum-iteration limit isn't optional — without one, a confused model can retrieve indefinitely at real cost.",
      ]} />

      <p>
        Giving the model control over whether to retrieve raises an obvious next question: what happens when the first retrieval it makes is simply wrong?
      </p>

      <ChapterPrevNext
        prev={{ id: "graphrag", title: "GraphRAG" }}
        next={{ id: "corrective-rag", title: "Corrective RAG" }}
        go={go}
      />
    </>
  );
}
