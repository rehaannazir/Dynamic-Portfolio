import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FlatSearchComplexityDiagram } from "../components/FlatSearchComplexityDiagram";

/* ── CHAPTER 21 — FLAT SEARCH ───────────────────────────────
   Part IV · Indexing Algorithms · Intermediate · 8 min · opens Part IV, depends on Ch.20 */
export function FlatSearchSection({ go }) {
  return (
    <>
      <ChapterHeader num="21" part="Part IV — Indexing Algorithms" difficulty="Intermediate" time="8 min"
        depends={[{ id: "grounding", label: "Grounding" }]} go={go} color="#f59e0b" />
      <h2 id="flat-search">Flat Search</h2>

      <LearningGoalCard goals={[
        "Implement and benchmark brute-force exact search as the baseline for this whole Part",
        "Derive its complexity and know exactly where it stops being practical",
        "Recognize the situations where flat search is genuinely still the right production choice",
      ]} />

      <p>
        Part III built a complete pipeline and quietly left one detail unexamined: what actually happens inside <code>vector_store.query()</code>. This Part opens that box, one algorithm at a time, starting with the simplest possible answer — check everything.
      </p>

      <h3>Exhaustive, and exact</h3>
      <p>
        <strong>Flat search</strong> (also called brute-force search) computes the query's distance to every single vector in the index and keeps the closest ones. There's no cleverness here, and that's the point: it's exact — it always finds the true nearest neighbors, with zero approximation error, because it never skips anything to check.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FlatSearchComplexityDiagram />
      </Reveal>

      <p>
        The cost is <strong>O(n·d)</strong> — linear in the number of vectors <code>n</code>, and linear in their dimensionality <code>d</code>. At a few thousand vectors, this is instant, often faster in practice than the overhead of building and maintaining a more complex index. At tens of millions of vectors, queried many times a second, it becomes the dominant cost in the entire system — which is exactly the wall Chapter 12 described in the abstract, and this Part spends the rest of its chapters routing around.
      </p>

      <CodeBlock
        execution="runnable"
        filename="flat_search.py"
        code={`import numpy as np
import time

def flat_search(query, vectors, top_k=5):
    # cosine similarity against every vector — no shortcuts
    sims = vectors @ query / (np.linalg.norm(vectors, axis=1) * np.linalg.norm(query))
    top_idx = np.argsort(-sims)[:top_k]
    return top_idx, sims[top_idx]

vectors = np.random.rand(100_000, 768)
query = np.random.rand(768)

t0 = time.time()
idx, scores = flat_search(query, vectors)
print(f"{time.time() - t0:.3f}s for 100,000 vectors")   # milliseconds, still fine here
# at 50,000,000 vectors, the same function becomes the bottleneck in the request`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: assuming a production system always needs a fancy ANN index. For a genuinely small corpus — thousands to low hundreds of thousands of vectors — flat search is simpler to operate, has zero recall loss, and is often fast enough that adding index complexity is solving a problem you don't actually have yet.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"When would you choose flat search over an ANN index in production?"</strong> When the corpus is small enough that exhaustive search is already fast — often up to a few hundred thousand vectors, depending on query volume and latency budget — the operational simplicity and zero recall loss of flat search outweigh any speed gain from a more complex index that also needs tuning and maintenance.
      </p>

      <Quiz
        question="What is flat search's time complexity relative to the number of vectors in the index?"
        options={["Constant — O(1)", "Logarithmic — O(log n)", "Linear — O(n)"]}
        correct={2}
        explain="Flat search checks every vector for every query, so cost scales directly with index size: double the vectors, double the work. This linear cost is exactly what every algorithm in the rest of this Part exists to avoid."
      />

      <SummaryCard points={[
        "Flat search is exact and exhaustive — it checks every vector, every query, and never misses a true nearest neighbor.",
        "Its cost is O(n·d): linear in both index size and vector dimensionality, which is fine at small scale and a real bottleneck at large scale.",
        "It's still the right production choice for small corpora — simplicity and zero recall loss have real value when you don't yet need to trade them away.",
      ]} />

      <p>
        Past a few hundred thousand vectors, flat search's linear cost becomes the bottleneck. FAISS is the library the field built to manage what comes next — not one algorithm, but a toolbox of them.
      </p>

      <ChapterPrevNext
        prev={{ id: "grounding", title: "Grounding" }}
        next={{ id: "faiss", title: "FAISS" }}
        go={go}
      />
    </>
  );
}
