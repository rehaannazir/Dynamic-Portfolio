import { ProductionChapterTemplate } from "./ProductionChapterTemplate";
import { FlowDiagram } from "../components/FlowDiagram";

/* ── CHAPTER 59 — KUBERNETES FOR RAG SYSTEMS ───────────────
   Part VIII · Production Engineering · Expert · 11 min · depends on Ch.58 */
export function KubernetesForRagSection({ go }) {
  return (
    <ProductionChapterTemplate
      go={go} num="59" id="kubernetes-for-rag" name="Kubernetes for RAG Systems" time="11 min" color="#f59e0b"
      depends={[{ id: "docker-for-rag", label: "Docker for RAG Systems" }]}
      goals={[
        "Deploy a multi-service RAG system on Kubernetes with the right resource type per component",
        "Understand why the vector database needs different handling than the stateless API layer",
        "Recognize the specific risk of treating a stateful component like a stateless one",
      ]}
      intro="The API layer of a RAG system is easy to scale horizontally and statelessly — spin up more identical pods behind a load balancer. The vector database is the part that needs deliberate, careful Kubernetes design, because it holds state a careless deployment can lose."
      diagram={
        <FlowDiagram
          steps={[
            { label: "Ingress", sub: "routes external traffic", col: "#3b82f6" },
            { label: "API Deployment", sub: "stateless, horizontally scaled", col: "#8b5cf6" },
            { label: "Vector DB StatefulSet", sub: "persistent volume, stable identity", col: "#f472b6" },
          ]}
          caption="The API layer scales like any stateless service. The vector database does not — it needs a StatefulSet, not a Deployment."
        />
      }
      code={{
        filename: "vector-db.yaml",
        execution: "illustrative",
        snippet: `apiVersion: apps/v1
kind: StatefulSet          # NOT a Deployment — pods need stable identity + storage
metadata:
  name: vector-db
spec:
  serviceName: vector-db
  replicas: 3
  volumeClaimTemplates:
    - metadata: { name: data }
      spec:
        accessModes: ["ReadWriteOnce"]
        resources: { requests: { storage: 100Gi } }   # persists across pod restarts`,
      }}
      productionInsight="Resource requests for any GPU-backed component (a local embedding or reranking model) need explicit scheduling constraints — Kubernetes won't infer GPU requirements, and an unscheduled pod fails silently until someone notices."
      commonMistake={<>Common mistake: deploying the vector database as an ordinary Deployment instead of a StatefulSet. A Deployment's pods are interchangeable and disposable by design — exactly wrong for a component whose entire job is holding persistent state that must survive a pod being rescheduled.</>}
      interviewQ="Why does the vector database component of a RAG system need special handling in Kubernetes compared to the stateless API layer?"
      interviewA={<>The API layer is stateless — any pod can handle any request, so a standard Deployment with horizontal scaling works fine. The vector database holds the actual index as persistent state; losing that state on a pod reschedule is a real outage, which is why it needs a StatefulSet with a persistent volume claim, not a Deployment.</>}
      quiz={{
        question: "What Kubernetes resource type is appropriate for a component needing persistent, stable storage, like a vector database?",
        options: ["Deployment", "StatefulSet", "ConfigMap"],
        correct: 1,
        explain: "A StatefulSet gives each pod a stable identity and a persistent volume that survives rescheduling — exactly what a stateful component like a vector database needs, unlike a Deployment's interchangeable, disposable pods.",
      }}
      summaryPoints={[
        "The API layer scales horizontally and statelessly with a standard Deployment — the easy part.",
        "The vector database needs a StatefulSet with persistent volumes, since losing its state on a pod reschedule is a real outage.",
        "GPU-backed components need explicit scheduling constraints — Kubernetes doesn't infer them automatically.",
      ]}
      transition="A running system in production is invisible until something goes wrong — which is what the next chapter exists to prevent."
      prev={{ id: "docker-for-rag", title: "Docker for RAG Systems" }}
      next={{ id: "monitoring", title: "Monitoring" }}
    />
  );
}
