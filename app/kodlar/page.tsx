"use client";
import { motion, AnimatePresence } from "motion/react";
import { PageHeader } from "@/components/PageHeader";
import { CodeBlock } from "@/components/CodeBlock";
import { BlankFill } from "@/components/BlankFill";
import { KODLAR_HTML, KODLAR_JS_EASY, KODLAR_JS_HARD } from "@/lib/data";
import { useStore } from "@/lib/store";
import { Flame, Snowflake } from "lucide-react";

export default function KodlarPage() {
  const diff = useStore((s) => s.memDiff);
  const setDiff = useStore((s) => s.setMemDiff);
  const parts = diff === "hard" ? KODLAR_JS_HARD : KODLAR_JS_EASY;

  return (
    <>
      <PageHeader
        icon="⚡"
        title="Kodlar — Memorize Mode"
        subtitle="The instructor's Basic Photo DB code. Q17 of the fill-in-blank section comes straight from here. Drill it until automatic."
        bookmarkId="kodlar"
        pill="Highest yield"
      />

      <section className="mb-10">
        <h3 className="text-base font-semibold text-[var(--color-info)] mb-2">Full HTML (for context — no blanks)</h3>
        <CodeBlock code={KODLAR_HTML} lang="markup" />
      </section>

      <section className="mb-6">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
          <h3 className="text-base font-semibold text-[var(--color-info)]">
            JS — fill in the blanks
          </h3>
          <div className="inline-flex p-1 bg-[var(--color-panel)] border border-[var(--color-border)] rounded-lg text-sm">
            <button
              onClick={() => setDiff("easy")}
              className={`relative px-4 py-1.5 rounded-md flex items-center gap-1.5 transition-colors ${
                diff === "easy" ? "text-black" : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
              }`}
            >
              {diff === "easy" && (
                <motion.div
                  layoutId="diff-pill"
                  className="absolute inset-0 bg-[var(--color-accent)] rounded-md"
                />
              )}
              <Snowflake className="w-3.5 h-3.5 relative" />
              <span className="relative font-semibold">Easy</span>
            </button>
            <button
              onClick={() => setDiff("hard")}
              className={`relative px-4 py-1.5 rounded-md flex items-center gap-1.5 transition-colors ${
                diff === "hard" ? "text-black" : "text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
              }`}
            >
              {diff === "hard" && (
                <motion.div
                  layoutId="diff-pill"
                  className="absolute inset-0 bg-[var(--color-accent)] rounded-md"
                />
              )}
              <Flame className="w-3.5 h-3.5 relative" />
              <span className="relative font-semibold">Hard</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={diff}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
          >
            <BlankFill id="kodlar" parts={parts} />
          </motion.div>
        </AnimatePresence>
      </section>

      <section className="mt-12">
        <h3 className="text-base font-semibold text-[var(--color-info)] mb-2">Full reference — copy any of these</h3>
        <CodeBlock
          code={parts.map((p, i) => (i % 2 === 0 ? p : p)).join("")}
          lang="javascript"
          title="The complete code"
        />
      </section>
    </>
  );
}
