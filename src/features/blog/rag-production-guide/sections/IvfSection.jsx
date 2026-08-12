import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { IvfClusterDiagram } from "../components/IvfClusterDiagram";

/* ── CHAPTER 23 — IVF ───────────────────────────────────────
   Part IV · Indexing Algorithms · Advanced · 10 min · depends on Ch.22 */
export function IvfSection({ go }) {
  return (
    <>
      <ChapterHeader num="23" part="Part IV — Indexing Algorithms" difficulty="Advanced" time="10 min"
        depends={[{ id: "faiss", label: "FAISS" }]} go={go} color="#f59e0b" />
      <h2 id="ivf">IVF</h2>

      <LearningGoalCard goals={[
        "Explain how an inverted file index partitions vector space to avoid full scans",
        "Understand what the nprobe parameter controls, and its direct trade-off with recall",
        "Recognize IVF as the first genuinely approximate algorithm in this book"
      ]} />

      <p>
        This is the first algorithm in this Part that actually approximates — trading a small, tunable amount of recall for a large speed gain, exactly as Chapter 12 previewed in the abstract. The idea is disarmingly simple: don't search everything, search only the part of the space the query is actually near.
      </p>

      <h3>Partition first, search second</h3>
      <p>
        An <strong>inverted file index</strong> (IVF) starts by clustering the entire vector space into a fixed number of groups — <code>nlist</code> clusters — during index build, typically using k-means. Each cluster has a center point. At query time, instead of comparing the query to every vector, IVF first finds the nearest cluster center(s), then only searches the vectors inside those clusters. If the space is split into 100 clusters and the query only searches 2 of them, that's roughly a 50x reduction in comparisons — before any other optimization is applied.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <IvfClusterDiagram />
      </Reveal>

      <h3>nprobe: the recall/speed dial</h3>
      <p>
        <code>nprobe</code> controls how many clusters get searched per query. Set it to 1, and you only search the single nearest cluster — fastest, but a true nearest neighbor sitting just across a cluster boundary gets missed entirely. Set it higher, and you search more clusters, catching more boundary cases at the cost of more comparisons. This is IVF's entire tuning story in one parameter: <code>nprobe</code> is a direct, continuous dial between speed and recall, unlike flat search which offers no dial at all.
      </p>

      <CodeBlock
        execution="runnable"
        filename="ivf_index.py"
        code={`import faiss
import numpy as np

d = 768
nlist = 100  # number of clusters
quantizer = faiss.IndexFlatL2(d)
index = faiss.IndexIVFFlat(quantizer, d, nlist)

vectors = np.random.rand(100_000, d).astype("float32")
index.train(vectors)   # k-means to find cluster centers
index.add(vectors)

index.nprobe = 8        # search the 8 nearest clusters per query
D, I = index.search(np.random.rand(1, d).astype("float32"), k=5)
# raise nprobe toward nlist for higher recall, lower for more speed`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: leaving <code>nprobe</code> at a low default and silently losing recall without realizing it — nothing errors when a true nearest neighbor is missed because its cluster wasn't searched. Tune <code>nprobe</code> against a real evaluation set (this book's evaluation Part covers exactly how), not by guessing.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"What does the nprobe parameter control in an IVF index, and what's the trade-off in tuning it?"</strong> It controls how many of the index's clusters get searched per query. Lower nprobe means fewer comparisons and faster queries, but a higher chance of missing a true nearest neighbor whose cluster wasn't among those searched. Higher nprobe recovers that recall at the cost of speed — it's a direct, continuous dial between the two.
      </p>

      <Quiz
        question="IVF speeds up search by doing what to the vector space first?"
        options={["Compressing every vector to fewer bits", "Partitioning it into clusters searched selectively", "Removing duplicate vectors"]}
        correct={1}
        explain="IVF's core idea is clustering: partition the space once at build time, then at query time only search the clusters nearest the query instead of every vector in the index. Compression (PQ) and deduplication are different techniques covered elsewhere."
      />

      <SummaryCard points={[
        "IVF partitions the vector space into clusters at build time, then searches only the nearest cluster(s) to a query at search time.",
        "nprobe is the tuning dial: how many clusters get searched, trading recall directly against speed.",
        "This is the first genuinely approximate algorithm in this book — the recall/speed trade-off from Chapter 12 becomes a real, adjustable number here.",
      ]} />

      <p>
        IVF makes search faster by not looking everywhere. It doesn't shrink what's stored in each cluster — every vector inside a searched cluster is still compared at full precision. The next technique attacks that other cost directly: compressing the vectors themselves.
      </p>

      <ChapterPrevNext
        prev={{ id: "faiss", title: "FAISS" }}
        next={{ id: "pq", title: "PQ" }}
        go={go}
      />
    </>
  );
}
