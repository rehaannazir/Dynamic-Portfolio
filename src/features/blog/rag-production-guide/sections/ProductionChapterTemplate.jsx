import { Server, X } from "lucide-react";
import { Reveal } from "@/lib/motion";
import { Callout } from "../components/Callout";
import { ChapterHeader } from "../components/ChapterHeader";
import { LearningGoalCard } from "../components/LearningGoalCard";
import { SummaryCard } from "../components/SummaryCard";
import { Quiz } from "../components/Quiz";
import { ChapterPrevNext } from "../components/ChapterPrevNext";
import { CodeBlock } from "../components/CodeBlock";

/* Shared chapter template for Part VIII's infra/framework chapters (Ch.54 onward) — same
   rationale as VectorDbChapterTemplate for Part V: these chapters share one shape (intro,
   one diagram, one code sample, a production insight, a common mistake, interview Q, quiz,
   summary, transition), so each chapter is a data object passed to one component instead of
   a near-duplicate file. `diagram` is a rendered node (each chapter's diagram differs in kind,
   unlike Part V's uniform spec table), so it's passed as children-shaped content, not a prop. */
export function ProductionChapterTemplate({
  num, id, name, difficulty = "Expert", time, color, depends, go,
  goals, intro, diagram, code, productionInsight, commonMistake,
  interviewQ, interviewA, quiz, summaryPoints, transition, prev, next,
}) {
  return (
    <>
      <ChapterHeader num={num} part="Part VIII — Production Engineering" difficulty={difficulty} time={time}
        depends={depends} go={go} color={color} />
      <h2 id={id}>{name}</h2>

      <LearningGoalCard goals={goals} />

      <p>{intro}</p>

      {diagram && <Reveal variant="blur" duration={0.7}>{diagram}</Reveal>}

      <CodeBlock execution={code.execution || "illustrative"} filename={code.filename} note={code.note} code={code.snippet} />

      <Callout icon={Server} color="#f59e0b">{productionInsight}</Callout>

      <Callout icon={X} color="#ef4444">{commonMistake}</Callout>

      <p className="not-prose mt-8 mb-2">
        <span className="mono text-xs uppercase tracking-wide text-slate-400">Interview question</span>
      </p>
      <p><strong>&quot;{interviewQ}&quot;</strong> {interviewA}</p>

      <Quiz {...quiz} />

      <SummaryCard points={summaryPoints} />

      <p>{transition}</p>

      <ChapterPrevNext prev={prev} next={next} go={go} />
    </>
  );
}
