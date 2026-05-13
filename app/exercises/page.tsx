"use client";
import { PageHeader } from "@/components/PageHeader";
import { CodeRunner } from "@/components/CodeRunner";
import { EXERCISES } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function ExercisesPage() {
  const done = useStore((s) => s.exercises).length;
  return (
    <>
      <PageHeader
        icon="💻"
        title="Coding Exercises"
        subtitle="Write code, click Run, watch it execute in the live iframe. Click 'Show solution' only when stuck."
        bookmarkId="exercises"
        pill={`${done}/${EXERCISES.length}`}
      />
      {EXERCISES.map((ex) => (
        <CodeRunner
          key={ex.id}
          id={ex.id}
          title={ex.title}
          prompt={ex.prompt}
          starter={ex.starter}
          solution={ex.solution}
          lang={ex.lang}
        />
      ))}
    </>
  );
}
