import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 54 — FASTAPI FOR RAG SERVICES ─────────────────
   Part VIII · Production Engineering · Expert · 11 min · opens Part VIII, depends on Ch.20 */
export function FastApiForRagSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="54" id="fastapi-for-rag" name="FastAPI for RAG Services" time="11 min" color="#f59e0b"
      depends={[{ id: "grounding", label: "Grounding" }]}
      goals={[
        "Wrap the Chapter 20 pipeline in a real HTTP service with proper request/response schemas",
        "Stream a generated answer over HTTP instead of blocking until it's complete",
        "Handle the specific failure states a RAG endpoint has that a generic API doesn't",
      ]}
      intro="You have a working pipeline. This chapter isn't a FastAPI tutorial — it's the specific request handling, streaming behavior, and error states a RAG endpoint needs that a generic CRUD API doesn't, because empty retrieval and an embedding-service timeout aren't hypothetical edge cases here, they're routine."
      diagram={
        <FlowDiagram
          steps={[
            { label: "Request", sub: "validate schema", col: "#3b82f6" },
            { label: "Retrieve", sub: "Ch.17, may return empty", col: "#8b5cf6" },
            { label: "Generate", sub: "Ch.19, streamed", col: "#f472b6" },
            { label: "Response", sub: "tokens as they arrive", col: "#10b981" },
          ]}
          caption="Every stage after 'Request' can fail in a RAG-specific way — empty retrieval, a slow embedding call, a dropped stream."
        />
      }
      code={{
        filename: "main.py",
        execution: "illustrative",
        snippet: `from fastapi import FastAPI
from fastapi.responses import StreamingResponse

app = FastAPI()

@app.post("/answer")
async def answer(body: AskRequest):
    chunks = await retrieve(body.question)
    if not chunks:
        return {"answer": None, "reason": "no_relevant_context"}   # explicit, not a silent empty string

    prompt = build_prompt(body.question, chunks)
    return StreamingResponse(generate_stream(prompt), media_type="text/event-stream")`,
      }}
      productionInsight="A RAG endpoint should distinguish 'no relevant context found' from 'the service errored' — collapsing both into the same generic error response makes debugging a bad answer in production much harder than it needs to be."
      commonMistake={<>Common mistake: calling a synchronous embedding or retrieval client from inside an <code>async def</code> endpoint. It blocks the entire event loop for every other concurrent request while it waits — exactly the problem Chapter 57 covers properly.</>}
      interviewQ="What RAG-specific failure states should a production API explicitly handle that a generic API doesn't?"
      interviewA={<>Empty or low-confidence retrieval (nothing relevant was found), embedding-service timeouts on the query-embedding call, and generation-stream interruptions mid-response — each needs its own explicit handling rather than falling through to a generic 500 error, since each implies a different fix and a different user-facing message.</>}
      quiz={{
        question: "What HTTP response pattern is appropriate for a token-by-token generated answer?",
        options: ["A single JSON blob returned after full generation completes", "A streaming response, sending tokens as they're generated", "A 202 Accepted with no body"],
        correct: 1,
        explain: "Chapter 19 covered why streaming matters for UX; at the API layer, that means the endpoint itself needs to support a streaming response type rather than buffering the entire answer before returning anything.",
      }}
      summaryPoints={[
        "A RAG endpoint's request/response shape needs to account for empty retrieval and streamed generation, not just a generic request/response cycle.",
        "Streaming responses require the endpoint itself to support it — StreamingResponse or equivalent, not a buffered JSON return.",
        "Blocking the event loop with a synchronous call inside an async endpoint silently stalls every other concurrent request.",
      ]}
      transition="FastAPI is the service shell. The next two chapters cover the two dominant frameworks used to build what runs inside it."
      prev={{ id: "context-engineering", title: "Context Engineering" }}
      next={{ id: "langchain-in-production", title: "LangChain in Production" }}
    />
  );
}
