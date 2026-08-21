import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { SITE_URL } from "@/constants";
import { TOC } from "./toc";
import { Hero } from "./sections/Hero";
import { StatsBar } from "./sections/StatsBar";
import { TocSidebar } from "./sections/TocSidebar";
import { HistoryOfIrSection } from "./sections/HistoryOfIrSection";
import { WhyLlmsHallucinateSection } from "./sections/WhyLlmsHallucinateSection";
import { WhyRagExistsSection } from "./sections/WhyRagExistsSection";
import { EvolutionToRagSection } from "./sections/EvolutionToRagSection";
import { VectorsSection } from "./sections/VectorsSection";
import { EmbeddingsSection } from "./sections/EmbeddingsSection";
import { DistanceMetricsSection } from "./sections/DistanceMetricsSection";
import { CosineSimilaritySection } from "./sections/CosineSimilaritySection";
import { DotProductSection } from "./sections/DotProductSection";
import { EuclideanDistanceSection } from "./sections/EuclideanDistanceSection";
import { HighDimensionalSpaceSection } from "./sections/HighDimensionalSpaceSection";
import { AnnIntuitionSection } from "./sections/AnnIntuitionSection";
import { DocumentsSection } from "./sections/DocumentsSection";
import { ChunkingSection } from "./sections/ChunkingSection";
import { GeneratingEmbeddingsSection } from "./sections/GeneratingEmbeddingsSection";
import { VectorStorageSection } from "./sections/VectorStorageSection";
import { RetrievalSection } from "./sections/RetrievalSection";
import { PromptConstructionSection } from "./sections/PromptConstructionSection";
import { LlmResponseSection } from "./sections/LlmResponseSection";
import { GroundingSection } from "./sections/GroundingSection";
import { FlatSearchSection } from "./sections/FlatSearchSection";
import { FaissSection } from "./sections/FaissSection";
import { IvfSection } from "./sections/IvfSection";
import { PqSection } from "./sections/PqSection";
import { OpqSection } from "./sections/OpqSection";
import { HnswSection } from "./sections/HnswSection";
import { AnnoySection } from "./sections/AnnoySection";
import { ScannSection } from "./sections/ScannSection";
import { ChromaSection } from "./sections/ChromaSection";
import { PineconeSection } from "./sections/PineconeSection";
import { MilvusSection } from "./sections/MilvusSection";
import { WeaviateSection } from "./sections/WeaviateSection";
import { QdrantSection } from "./sections/QdrantSection";
import { PgvectorSection } from "./sections/PgvectorSection";
import { LanceDbSection } from "./sections/LanceDbSection";
import { ElasticsearchSection } from "./sections/ElasticsearchSection";
import { HybridSearchSection } from "./sections/HybridSearchSection";
import { MetadataFilteringSection } from "./sections/MetadataFilteringSection";
import { QueryExpansionSection } from "./sections/QueryExpansionSection";
import { HydeSection } from "./sections/HydeSection";
import { ParentDocumentRetrievalSection } from "./sections/ParentDocumentRetrievalSection";
import { MultiVectorRetrievalSection } from "./sections/MultiVectorRetrievalSection";
import { ContextCompressionSection } from "./sections/ContextCompressionSection";
import { RerankingSection } from "./sections/RerankingSection";
import { CrossEncodersSection } from "./sections/CrossEncodersSection";
import { GraphRagSection } from "./sections/GraphRagSection";
import { AgenticRagSection } from "./sections/AgenticRagSection";
import { CorrectiveRagSection } from "./sections/CorrectiveRagSection";
import { SelfRagSection } from "./sections/SelfRagSection";
import { AdaptiveRagSection } from "./sections/AdaptiveRagSection";
import { MultiHopRetrievalSection } from "./sections/MultiHopRetrievalSection";
import { LongContextRagSection } from "./sections/LongContextRagSection";
import { ContextEngineeringSection } from "./sections/ContextEngineeringSection";
import { FastApiForRagSection } from "./sections/FastApiForRagSection";
import { LangChainProductionSection } from "./sections/LangChainProductionSection";
import { LlamaIndexProductionSection } from "./sections/LlamaIndexProductionSection";
import { AsyncPipelinesSection } from "./sections/AsyncPipelinesSection";
import { DockerForRagSection } from "./sections/DockerForRagSection";
import { KubernetesForRagSection } from "./sections/KubernetesForRagSection";
import { MonitoringSection } from "./sections/MonitoringSection";
import { LoggingSection } from "./sections/LoggingSection";
import { TracingSection } from "./sections/TracingSection";
import { CicdForRagSection } from "./sections/CicdForRagSection";
import { CachingSection } from "./sections/CachingSection";
import { ScalingSection } from "./sections/ScalingSection";
import { SecuritySection } from "./sections/SecuritySection";
import { MultiTenantSystemsSection } from "./sections/MultiTenantSystemsSection";
import { PrecisionSection } from "./sections/PrecisionSection";
import { RecallSection } from "./sections/RecallSection";
import { MrrSection } from "./sections/MrrSection";
import { NdcgSection } from "./sections/NdcgSection";
import { FaithfulnessSection } from "./sections/FaithfulnessSection";
import { ContextRecallSection } from "./sections/ContextRecallSection";
import { HallucinationDetectionSection } from "./sections/HallucinationDetectionSection";
import { LlmAsJudgeSection } from "./sections/LlmAsJudgeSection";
import { HumanEvaluationSection } from "./sections/HumanEvaluationSection";
import { ProjectPdfChatbotSection } from "./sections/ProjectPdfChatbotSection";
import { ProjectEnterpriseKnowledgeBaseSection } from "./sections/ProjectEnterpriseKnowledgeBaseSection";
import { ProjectResearchAssistantSection } from "./sections/ProjectResearchAssistantSection";
import { ProjectMultiDocumentRagSection } from "./sections/ProjectMultiDocumentRagSection";
import { ProjectAgenticAssistantSection } from "./sections/ProjectAgenticAssistantSection";
import { ProjectProductionSaasSection } from "./sections/ProjectProductionSaasSection";
import { RetrievalTrendsSection } from "./sections/RetrievalTrendsSection";
import { MemorySystemsSection } from "./sections/MemorySystemsSection";
import { KnowledgeGraphsFutureSection } from "./sections/KnowledgeGraphsFutureSection";
import { AgenticBoundarySection } from "./sections/AgenticBoundarySection";
import { EmergingResearchSection } from "./sections/EmergingResearchSection";

/* ─────────────────────────────────────────────────────────
   RAG MASTER GUIDE — same composition pattern as
   PythonAutomationPost: owns scroll-spy state and metadata,
   renders no prose itself. Chapters are added to the prose
   column (and to toc.js) one at a time as they're written.
───────────────────────────────────────────────────────── */
export default function RagProductionGuidePost({ back }) {
  const [active, setActive] = useState(TOC[0].id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => { entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); },
      { rootMargin: "-15% 0px -70% 0px" }
    );
    TOC.forEach(({ id }) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <article itemScope itemType="https://schema.org/BlogPosting">
      <Helmet>
        <title>Retrieval-Augmented Generation: The Complete Engineering Guide | Nexara</title>
        <meta name="description" content="The complete, chapter-by-chapter guide to RAG — from information retrieval history to production-grade multi-tenant systems. Real code, math, diagrams, and interactive tools." />
        <link rel="canonical" href={`${SITE_URL}/blog/rag-production-guide`} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`${SITE_URL}/blog/rag-production-guide`} />
        <meta property="og:title" content="Retrieval-Augmented Generation: The Complete Engineering Guide | Nexara" />
        <meta property="og:description" content="87 chapters, zero to production: RAG history, math, retrieval, indexing, vector databases, advanced retrieval, agentic RAG, production engineering, and evaluation." />
        <meta name="keywords" content="retrieval augmented generation,RAG tutorial,vector database,embeddings,RAG architecture,hybrid search,RAG evaluation,agentic RAG" />
        <meta property="article:author" content="Rehan Nazir" />
        <meta property="article:published_time" content="2026-07-24" />
        <meta property="article:section" content="AI Engineering" />
        <meta property="article:tag" content="RAG" />
        <meta property="article:tag" content="vector databases" />
        <meta property="article:tag" content="embeddings" />
        <meta property="article:tag" content="LLM" />
      </Helmet>

      <Hero back={back} go={go} />
      <StatsBar />

      <div className="max-w-6xl mx-auto px-5 pb-24">
        <div className="grid lg:grid-cols-[220px_1fr] gap-12">
          <TocSidebar active={active} go={go} />

          <div className="prose-blog max-w-2xl min-w-0">
            <HistoryOfIrSection go={go} />
            <WhyLlmsHallucinateSection go={go} />
            <WhyRagExistsSection go={go} />
            <EvolutionToRagSection go={go} />
            <VectorsSection go={go} />
            <EmbeddingsSection go={go} />
            <DistanceMetricsSection go={go} />
            <CosineSimilaritySection go={go} />
            <DotProductSection go={go} />
            <EuclideanDistanceSection go={go} />
            <HighDimensionalSpaceSection go={go} />
            <AnnIntuitionSection go={go} />
            <DocumentsSection go={go} />
            <ChunkingSection go={go} />
            <GeneratingEmbeddingsSection go={go} />
            <VectorStorageSection go={go} />
            <RetrievalSection go={go} />
            <PromptConstructionSection go={go} />
            <LlmResponseSection go={go} />
            <GroundingSection go={go} />
            <FlatSearchSection go={go} />
            <FaissSection go={go} />
            <IvfSection go={go} />
            <PqSection go={go} />
            <OpqSection go={go} />
            <HnswSection go={go} />
            <AnnoySection go={go} />
            <ScannSection go={go} />
            <ChromaSection go={go} />
            <PineconeSection go={go} />
            <MilvusSection go={go} />
            <WeaviateSection go={go} />
            <QdrantSection go={go} />
            <PgvectorSection go={go} />
            <LanceDbSection go={go} />
            <ElasticsearchSection go={go} />
            <HybridSearchSection go={go} />
            <MetadataFilteringSection go={go} />
            <QueryExpansionSection go={go} />
            <HydeSection go={go} />
            <ParentDocumentRetrievalSection go={go} />
            <MultiVectorRetrievalSection go={go} />
            <ContextCompressionSection go={go} />
            <RerankingSection go={go} />
            <CrossEncodersSection go={go} />
            <GraphRagSection go={go} />
            <AgenticRagSection go={go} />
            <CorrectiveRagSection go={go} />
            <SelfRagSection go={go} />
            <AdaptiveRagSection go={go} />
            <MultiHopRetrievalSection go={go} />
            <LongContextRagSection go={go} />
            <ContextEngineeringSection go={go} />
            <FastApiForRagSection go={go} />
            <LangChainProductionSection go={go} />
            <LlamaIndexProductionSection go={go} />
            <AsyncPipelinesSection go={go} />
            <DockerForRagSection go={go} />
            <KubernetesForRagSection go={go} />
            <MonitoringSection go={go} />
            <LoggingSection go={go} />
            <TracingSection go={go} />
            <CicdForRagSection go={go} />
            <CachingSection go={go} />
            <ScalingSection go={go} />
            <SecuritySection go={go} />
            <MultiTenantSystemsSection go={go} />
            <PrecisionSection go={go} />
            <RecallSection go={go} />
            <MrrSection go={go} />
            <NdcgSection go={go} />
            <FaithfulnessSection go={go} />
            <ContextRecallSection go={go} />
            <HallucinationDetectionSection go={go} />
            <LlmAsJudgeSection go={go} />
            <HumanEvaluationSection go={go} />
            <ProjectPdfChatbotSection go={go} />
            <ProjectEnterpriseKnowledgeBaseSection go={go} />
            <ProjectResearchAssistantSection go={go} />
            <ProjectMultiDocumentRagSection go={go} />
            <ProjectAgenticAssistantSection go={go} />
            <ProjectProductionSaasSection go={go} />
            <RetrievalTrendsSection go={go} />
            <MemorySystemsSection go={go} />
            <KnowledgeGraphsFutureSection go={go} />
            <AgenticBoundarySection go={go} />
            <EmergingResearchSection go={go} />
          </div>
        </div>
      </div>
    </article>
  );
}
