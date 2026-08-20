import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { CicdPipelineDiagram } from "../components/CicdPipelineDiagram";

/* ── CHAPTER 63 — CI/CD FOR RAG ─────────────────────────────
   Part VIII · Production Engineering · Expert · 10 min · depends on Ch.62 */
export function CicdForRagSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="63" id="cicd-for-rag" name="CI/CD for RAG" time="10 min" color="#f59e0b"
      depends={[{ id: "tracing", label: "Tracing" }]}
      goals={[
        "Add an eval-gate stage to a CI pipeline that a typical web service's CI doesn't need",
        "Understand why a RAG deploy can pass every unit test and still ship a quality regression",
        "Pin embedding-model versions deliberately, as a real CI/CD concern",
      ]}
      intro="A prompt tweak, a chunk-size change, or a reranker swap can all pass unit tests cleanly while quietly making answers worse — unit tests check that code runs, not that answers are good. RAG CI/CD needs a stage that checks the thing unit tests structurally can't: answer quality."
      diagram={<CicdPipelineDiagram />}
      code={{
        filename: ".github/workflows/deploy.yml",
        execution: "illustrative",
        snippet: `- name: Run eval gate
  run: python eval_gate.py --dataset golden_set.jsonl --min-score 0.85
  # fails the build if faithfulness/relevance drops below the threshold

- name: Deploy
  if: success()   # only reached if both tests AND the eval gate passed
  run: ./deploy.sh`,
      }}
      productionInsight="Pin the embedding model version explicitly in CI, and fail the build if it drifts unexpectedly — an unannounced embedding model upgrade from a provider can silently make new embeddings incompatible with an already-indexed corpus."
      commonMistake={<>Common mistake: deploying a prompt, chunking, or retrieval change with no automated check that it didn't regress answer quality — treating a RAG system's changes like ordinary code changes when they need behavioral regression testing a standard test suite doesn't provide.</>}
      interviewQ="What should a RAG system's CI pipeline check that a typical web service's CI pipeline doesn't?"
      interviewA={<>An eval gate — running a golden dataset of representative queries through the changed pipeline and checking that faithfulness, relevance, or retrieval-quality scores haven't regressed below a threshold. Standard unit and integration tests confirm the code runs; they say nothing about whether the answers it produces are still good.</>}
      quiz={{
        question: "What's the purpose of an eval-gate stage in a RAG CI/CD pipeline?",
        options: [
          "To speed up the build by skipping tests",
          "To catch answer-quality regressions before they reach production, not just code bugs",
          "To automatically write new unit tests",
        ],
        correct: 1,
        explain: "An eval gate runs the changed pipeline against a golden dataset and checks quality metrics before allowing deploy — catching the specific RAG failure mode where code runs fine but answers got worse, which unit tests can't detect.",
      }}
      summaryPoints={[
        "RAG CI/CD needs an eval-gate stage — golden dataset regression testing — that a typical web service's pipeline doesn't require.",
        "A change can pass every unit test and still regress answer quality, because unit tests check that code runs, not that answers are good.",
        "Embedding model version pinning belongs in CI too — an unannounced upgrade can silently break compatibility with an already-indexed corpus.",
      ]}
      transition="Shipping safely is one axis of production readiness. The next several chapters are about making the shipped system fast and cheap enough to actually run."
      prev={{ id: "tracing", title: "Tracing" }}
      next={{ id: "caching", title: "Caching" }}
    />
  );
}
