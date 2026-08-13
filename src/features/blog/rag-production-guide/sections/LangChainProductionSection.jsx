import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 55 — LANGCHAIN IN PRODUCTION ──────────────────
   Part VIII · Production Engineering · Expert · 11 min · depends on Ch.54 */
export function LangChainProductionSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="55" id="langchain-in-production" name="LangChain in Production" time="11 min" color="#f59e0b"
      depends={[{ id: "fastapi-for-rag", label: "FastAPI for RAG Services" }]}
      goals={[
        "Understand where LangChain's chain-composition abstractions genuinely save engineering time",
        "Compose a retrieval chain using LCEL (LangChain Expression Language)",
        "Weigh the real debugging cost these abstractions add against the speed they buy",
      ]}
      intro="LangChain is one of two dominant frameworks for composing a RAG pipeline's pieces (the other is Chapter 56's LlamaIndex). The engineering skill isn't learning its API surface — it's knowing which of its abstractions earn their complexity in a production system, and which are worth stripping back out once a pipeline stabilizes."
      diagram={
        <FlowDiagram
          steps={[
            { label: "Retriever", sub: "wraps Ch.17", col: "#3b82f6" },
            { label: "PromptTemplate", sub: "wraps Ch.18", col: "#8b5cf6" },
            { label: "LLM", sub: "wraps Ch.19", col: "#f472b6" },
            { label: "OutputParser", sub: "structures the result", col: "#10b981" },
          ]}
          caption="LCEL composes these with the pipe operator — each stage is independently swappable and independently testable."
        />
      }
      code={{
        filename: "chain.py",
        execution: "illustrative",
        snippet: `from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

prompt = ChatPromptTemplate.from_template(
    "Answer using only this context:\\n{context}\\n\\nQuestion: {question}"
)

chain = retriever | (lambda docs: {"context": docs, "question": RunnablePassthrough()}) | prompt | llm | StrOutputParser()
answer = chain.invoke("What's the cancellation policy?")`,
      }}
      productionInsight="LangChain's real value in production is composing pipeline pieces fast during iteration — swapping a retriever, prompt, or model with one line changed. That speed is worth the abstraction cost specifically while a pipeline's shape is still changing."
      commonMistake={<>Common mistake: adopting every available LangChain abstraction by default, including ones a project doesn't need, rather than using them selectively. A stack trace through several layers of chain composition is a real debugging cost once something goes wrong in production — pay it only where the composition is actually earning its keep.</>}
      interviewQ="What's a legitimate criticism of using a heavy framework like LangChain in a production RAG system?"
      interviewA={<>Debugging depth: a failure inside a composed chain can require stepping through several abstraction layers to find the actual failing call, compared to a hand-rolled pipeline where the failure point is usually one function away. That cost is real and worth weighing against the composition speed the framework buys during active development.</>}
      quiz={{
        question: "What does LCEL stand for in LangChain?",
        options: ["LangChain Execution Layer", "LangChain Expression Language", "Language Chain Evaluation Loop"],
        correct: 1,
        explain: "LCEL — LangChain Expression Language — is the pipe-operator composition syntax (retriever | prompt | llm | parser) used to chain pipeline stages together declaratively.",
      }}
      summaryPoints={[
        "LangChain's chain-composition abstractions (LCEL) let pipeline pieces be swapped and tested independently, fast.",
        "That speed is genuinely valuable during active iteration, and comes with a real debugging-depth cost once a pipeline is stable.",
        "The production skill is choosing which abstractions to keep and which to strip back out, not adopting every one by default.",
      ]}
      transition="LlamaIndex approaches the same composition problem from a different starting point — indexing-first rather than chain-first."
      prev={{ id: "fastapi-for-rag", title: "FastAPI for RAG Services" }}
      next={{ id: "llamaindex-in-production", title: "LlamaIndex in Production" }}
    />
  );
}
