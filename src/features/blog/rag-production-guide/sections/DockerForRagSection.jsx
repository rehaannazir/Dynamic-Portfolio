import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 58 — DOCKER FOR RAG SYSTEMS ───────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.57 */
export function DockerForRagSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="58" id="docker-for-rag" name="Docker for RAG Systems" time="10 min" color="#f59e0b"
      depends={[{ id: "async-pipelines", label: "Async Pipelines" }]}
      goals={[
        "Identify the RAG-specific challenges in containerizing a service, beyond generic app containerization",
        "Use multi-stage builds to keep large ML build dependencies out of the final image",
        "Decide which pipeline components belong in separate containers",
      ]}
      intro="Containerizing a RAG service isn't generic Docker practice with different file names — the specific challenges are large model artifacts and keeping local development behavior consistent with production, both of which generic app containerization guides don't cover."
      diagram={
        <FlowDiagram
          steps={[
            { label: "API container", sub: "FastAPI + app code", col: "#3b82f6" },
            { label: "Vector DB container", sub: "separate lifecycle, Ch.16", col: "#8b5cf6" },
            { label: "Embedding service", sub: "optional, own container", col: "#f472b6" },
          ]}
          caption="Separate containers with independent scaling and persistence, not one monolithic image."
        />
      }
      code={{
        filename: "Dockerfile",
        execution: "illustrative",
        snippet: `FROM python:3.11-slim AS builder
COPY requirements.txt .
RUN pip install --user -r requirements.txt   # build-time ML deps stay in this stage

FROM python:3.11-slim
COPY --from=builder /root/.local /root/.local   # only the installed packages carry over
COPY . /app
WORKDIR /app
CMD ["uvicorn", "main:app", "--host", "0.0.0.0"]`,
      }}
      productionInsight="The vector database almost always belongs in its own container with its own persistent volume, independent of the API container's lifecycle — restarting or redeploying the API shouldn't risk the index."
      commonMistake={<>Common mistake: baking embedding-model weights directly into the API image, or skipping a multi-stage build and shipping build-time dependencies (compilers, dev headers) in the final image — both produce bloated, slow-to-deploy images that also can't update the model without a full image rebuild.</>}
      interviewQ="What's a RAG-specific challenge in containerizing a service, beyond generic app containerization?"
      interviewA={<>Large model artifacts (embedding models, local inference weights) that shouldn't be baked into a rebuild-triggering image, and keeping local development's vector-DB behavior consistent with production's — a local in-memory or embedded store that behaves differently from the production deployment is a common source of "works on my machine" bugs specific to RAG systems.</>}
      quiz={{
        question: "Why might you run the vector database in its own container rather than inside the API service's container?",
        options: [
          "It's required by Docker's licensing terms",
          "Separation of concerns — independent scaling, persistence, and lifecycle from the API",
          "Containers can only run one process each, by law",
        ],
        correct: 1,
        explain: "The vector database has a fundamentally different lifecycle than the API layer — it holds persistent state that shouldn't be tied to API restarts or redeploys, and it may need to scale independently.",
      }}
      summaryPoints={[
        "Containerizing a RAG service means handling large model artifacts and local/production parity, not just generic app packaging.",
        "Multi-stage builds keep build-time ML dependencies out of the final, deployed image.",
        "The vector database belongs in its own container with its own persistent volume, independent of the API's lifecycle.",
      ]}
      transition="One container is easy to reason about. Running this reliably at scale, with multiple services that need to find and talk to each other, is what orchestration is for."
      prev={{ id: "async-pipelines", title: "Async Pipelines" }}
      next={{ id: "kubernetes-for-rag", title: "Kubernetes for RAG Systems" }}
    />
  );
}
