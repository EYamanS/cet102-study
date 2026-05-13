"use client";
import { PageHeader } from "@/components/PageHeader";
import { FlashCard } from "@/components/FlashCard";
import { DEFS } from "@/lib/data";
import { useStore } from "@/lib/store";

export default function DefsPage() {
  const got = useStore((s) => s.defs).length;
  return (
    <>
      <PageHeader
        icon="📖"
        title="Definitions"
        subtitle='One-line answers for the written exam. Click "mark" when you can recite it cold.'
        bookmarkId="defs"
        pill={`${got}/${DEFS.length}`}
      />
      <div className="grid sm:grid-cols-2 gap-3">
        {DEFS.map((d, i) => (
          <FlashCard key={i} idx={i} term={d.term} def={d.def} />
        ))}
      </div>
    </>
  );
}
