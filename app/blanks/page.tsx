"use client";
import { PageHeader } from "@/components/PageHeader";
import { BlankFill } from "@/components/BlankFill";
import { QUIZ } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function BlanksPage() {
  const blanks = useStore((s) => s.blanks);
  const done = Object.values(blanks).filter(Boolean).length;

  return (
    <>
      <PageHeader
        icon="✏️"
        title="Fill-in-the-Blank Quiz"
        subtitle="17 questions mirroring exam format. Type → Shift+Enter or Check. Green = correct. Q17 is the most important."
        bookmarkId="blanks"
        pill={`${done}/${QUIZ.length}`}
      />
      {QUIZ.map((q) => (
        <BlankFill key={q.id} id={q.id} parts={q.parts} title={q.title} />
      ))}
    </>
  );
}
