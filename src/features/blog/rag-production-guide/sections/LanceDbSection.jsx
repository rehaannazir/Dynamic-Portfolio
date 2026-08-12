import { VectorDbChapterTemplate } from "./VectorDbChapterTemplate";

/* ── CHAPTER 35 — LANCEDB ───────────────────────────────────
   Part V · Vector Databases · Intermediate · 7 min · depends on Ch.34 */
export function LanceDbSection({ go }) {
  return (
    <VectorDbChapterTemplate
      go={go} num="35" id="lancedb" name="LanceDB" time="7 min" color="#fb923c"
      depends={[{ id: "pgvector", label: "pgvector" }]}
      intro={<>pgvector piggybacks on an existing relational database. LanceDB takes Chroma's embedded simplicity in a different direction — built on a columnar storage format designed for versioned, analytical workloads rather than a general-purpose database engine underneath.</>}
      specRows={[
        ["Deployment", "Embedded / serverless — no server process required"],
        ["Underlying index", "IVF-PQ (Ch.23, Ch.24) by default"],
        ["Filtering / hybrid", "Metadata filtering; full-text search supported"],
        ["Scaling ceiling", "Small to large — columnar format scales well for analytical access patterns"],
        ["Pricing posture", "Open-source and free; embedded, so cost is wherever it runs (local disk or object storage)"],
      ]}
      code={{
        filename: "lancedb_example.py",
        execution: "illustrative",
        snippet: `import lancedb

db = lancedb.connect("./lancedb_data")
table = db.create_table("docs", data=[
    {"vector": [0.12, -0.4, 0.88], "source": "policy.pdf", "text": "..."}
])

results = table.search([0.1, -0.3, 0.9]).where("source = 'policy.pdf'").limit(5).to_list()
# datasets are versioned — table.checkout(version) reads a prior snapshot`,
      }}
      productionInsight="LanceDB's columnar Lance format means vector data sits alongside your other structured fields in the same efficient storage layer, and dataset versioning comes for free — useful when you need to reproduce exactly what an index looked like at a specific point in time, not just what it looks like now."
      commonMistake={<>Common mistake: treating LanceDB as a drop-in Chroma replacement without considering its columnar-analytical design center — it shines specifically where dataset versioning and analytical access patterns matter, not just as another embedded option.</>}
      interviewQ="What advantage does LanceDB's columnar storage format offer over row-based vector stores?"
      interviewA={<>Columnar storage is efficient for analytical access patterns — scanning a specific field across many rows — and pairs naturally with dataset versioning, letting you check out a prior snapshot of the index. Row-based stores optimize for fetching whole records quickly, a different access pattern with different trade-offs.</>}
      quiz={{
        question: "LanceDB is built on what storage paradigm?",
        options: ["Row-based, like a traditional relational database", "Columnar (the Lance format)", "Key-value only, no structured fields"],
        correct: 1,
        explain: "LanceDB is built on the columnar Lance format, which is what enables its efficient analytical access patterns and built-in dataset versioning — a different underlying storage model than the row-based engines most databases use.",
      }}
      summaryPoints={[
        "LanceDB runs embedded, like Chroma, but on a columnar storage format (Lance) built for analytical access patterns.",
        "Dataset versioning comes built in — you can check out a prior snapshot of the index, not just query its current state.",
        "The right choice when you want embedded simplicity plus strong analytical and versioning capabilities Chroma doesn't offer.",
      ]}
      bestFit="Teams wanting embedded simplicity plus strong analytical and versioning capabilities beyond what Chroma offers."
      transition={<>Every product covered so far was built as a vector database from the ground up. The last stop in this Part is the opposite case entirely — a search engine that already existed, with vector capability added on.</>}
      prev={{ id: "pgvector", title: "pgvector" }}
      next={{ id: "elasticsearch", title: "Elasticsearch" }}
    />
  );
}
