import { Server, X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";
import { VectorDbSpecTable } from "../components/VectorDbSpecTable";

/* Shared chapter template for all of Part V (Ch.29-36) — per the approved architecture's "one
   fixed template" spec for this Part. Every product chapter is a data object passed to this
   one component, rather than 8 near-duplicate section files: same structure, same callout
   placement, same quiz/summary/prevnext shape, genuinely different content per product. */
export function VectorDbChapterTemplate({
  num, id, name, difficulty = "Intermediate", time, color, depends, go,
  intro, bestFit, specRows, code, productionInsight, commonMistake,
  interviewQ, interviewA, quiz, summaryPoints, transition, prev, next,
}) {
  return (
    <>
      <ChapterHeader num={num} part="Part V — Vector Databases" difficulty={difficulty} time={time}
        depends={depends} go={go} color={color} />
      <h2 id={id}>{name}</h2>

      <LearningGoalCard goals={[
        `Know ${name}'s deployment model, underlying index, and where it fits relative to the algorithms in Part IV`,
        "Run a minimal store-and-query example in its actual API shape",
        "Identify the specific scenario where it's the clearest right choice",
      ]} />

      <p>{intro}</p>

      <Reveal variant="blur" duration={0.7}>
        <VectorDbSpecTable name={name} col={color} rows={specRows} />
      </Reveal>

      <CodeBlock execution={code.execution || "illustrative"} filename={code.filename} note={code.note} code={code.snippet} />

      <Callout icon={Server} color="#f59e0b">{productionInsight}</Callout>

      <Callout icon={X} color="#ef4444">{commonMistake}</Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p><strong>"{interviewQ}"</strong> {interviewA}</p>

      <Quiz {...quiz} />

      <SummaryCard points={summaryPoints} />

      <p><strong>Best fit:</strong> {bestFit}</p>
      <p>{transition}</p>

      <ChapterPrevNext prev={prev} next={next} go={go} />
    </>
  );
}
