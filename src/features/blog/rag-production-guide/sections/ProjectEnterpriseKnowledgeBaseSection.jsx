import { X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { FanOutDiagram } from "../components/FanOutDiagram";

/* ── CHAPTER 78 — PROJECT: ENTERPRISE KNOWLEDGE BASE ───────
   Part X · End-to-End Projects · Expert · 16 min · depends on Ch.77, Ch.38, Ch.67 */
export function ProjectEnterpriseKnowledgeBaseSection({ go }) {
  return (
    <>
      <ChapterHeader num="78" part="Part X — End-to-End Projects" difficulty="Expert" time="16 min"
        depends={[
          { id: "project-pdf-chatbot", label: "Project: PDF Chatbot" },
          { id: "metadata-filtering", label: "Metadata Filtering" },
          { id: "multi-tenant-systems", label: "Multi-Tenant Systems" },
        ]} go={go} color="#818cf8" />
      <h2 id="project-enterprise-knowledge-base">Project: Enterprise Knowledge Base</h2>

      <LearningGoalCard goals={[
        "Design ingestion for a corpus pulled from several different internal systems at once",
        "Make permission enforcement structural, not an afterthought bolted onto search",
        "Recognize why this project shape is the most commonly requested real-world RAG system",
      ]} />

      <p>
        The previous project's PDFs sat in one folder, readable by anyone who asked. Real organizations don't work that way — knowledge lives across a wiki, a ticketing system, a shared drive, and a dozen other tools, and not everyone is supposed to see all of it. This project is where multi-source ingestion and permissions stop being abstract chapters and become the actual hard part of the build.
      </p>

      <h3>Ingest from everywhere, filter from the start</h3>
      <p>
        Each source system needs its own connector — a wiki API, a ticketing system export, a shared-drive crawler — normalizing into the same clean-text shape Chapter 13 assumes, before anything downstream touches it. Every chunk carries the permission metadata its source system defines, and every retrieval call pre-filters by the requesting user's access (Chapter 67), never post-filters. Get this backwards and the project isn't a knowledge base, it's a data leak waiting for the wrong query.
      </p>

      <Reveal variant="blur" duration={0.7}>
        <FanOutDiagram
          source={{ label: "Multi-source ingestion", sub: "wiki, tickets, shared drive", col: "#818cf8" }}
          branches={[
            { label: "Normalize", sub: "Ch.13, one clean-text shape", col: "#3b82f6" },
            { label: "Tag permissions", sub: "carried from each source", col: "#f59e0b" },
            { label: "Index", sub: "Ch.16, permission metadata attached", col: "#10b981" },
          ]}
          ariaLabel="Multi-source ingestion from wiki, tickets, and shared drive, normalized to one clean text shape, tagged with permissions carried from each source system, then indexed with that permission metadata attached."
        />
      </Reveal>

      <CodeBlock
        execution="illustrative"
        filename="ingest_multi_source.py"
        code={`SOURCES = [WikiConnector(), TicketConnector(), DriveConnector()]

def ingest_all():
    for source in SOURCES:
        for doc in source.fetch():
            text = load_and_clean(doc.raw)              # Ch.13, one shape regardless of origin
            permissions = source.get_permissions(doc)    # carried through, not inferred later
            for chunk in fixed_size_chunks(text):
                vector_store.upsert(
                    embed(chunk),
                    metadata={"source": source.name, "allowed_groups": permissions},
                )

def retrieve_for_user(query, user):
    return vector_store.query(embed(query), filter={"allowed_groups": {"$in": user.groups}})
    # pre-filter, per Ch.67 — never retrieve first and filter after`}
      />

      <Callout icon={X} color="#f59e0b">
        Common mistake: bolting permissions on as a post-filter after retrieval, instead of designing the ingestion and indexing layer around them from the start. This is the exact failure mode Chapter 67 warned about — a bug in a post-filter step can let unauthorized content through after it already occupied a result slot, which pre-filtering structurally prevents.
      </Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p>
        <strong>"How would you design ingestion for a knowledge base pulling from five different internal systems with different permission models?"</strong> Give each source its own connector normalizing into one common clean-text shape, and carry each source's native permission model through as chunk metadata at ingestion time rather than trying to reconcile five different permission systems at query time — then filter every retrieval call by that metadata before search runs, not after.
      </p>

      <Quiz
        question="Which earlier chapter's lesson is most directly at risk of being skipped in this project, with real consequences?"
        options={["Chapter 8, Cosine Similarity", "Chapter 67, permission pre-filtering", "Chapter 21, Flat Search"]}
        correct={1}
        explain="This project's entire risk profile centers on Chapter 67's lesson: permission filtering has to happen before search runs, not after, or a bug can let unauthorized content leak through — this is the one earlier lesson where skipping it has real, not just theoretical, consequences."
      />

      <SummaryCard points={[
        "Multi-source ingestion needs one normalized clean-text shape regardless of how varied the source systems are.",
        "Permission metadata is carried through from each source at ingestion time, not reconstructed at query time.",
        "Every retrieval call pre-filters by the requesting user's access — the structural defense Chapter 67 introduced, applied for real here.",
      ]}
      />

      <p>
        Knowledge bases answer "what do we know." A research assistant needs to actively investigate — which pulls in Part VII's advanced retrieval patterns for real, not just as theory.
      </p>

      <ChapterPrevNext
        prev={{ id: "project-pdf-chatbot", title: "Project: PDF Chatbot" }}
        next={{ id: "project-research-assistant", title: "Project: AI Research Assistant" }}
        go={go}
      />
    </>
  );
}