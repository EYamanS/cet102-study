"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2, Circle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";

const TIPS = [
  "Read the question fully before writing.",
  "For fill-in code: count { } ( ) [ ] — missing one is the most common error.",
  "JSON keys = double quotes only.",
  "= assigns, == loose-compares, === strict-compares. Use === if unsure.",
  "fetch is almost always two .then()s: response → .json() → data.",
  "Variables in HTML strings → backticks ` and ${var}, not '+ var +'.",
  "Read input: document.getElementById(\"id\").value",
  "Write to div: .innerHTML = ... (replace) or += ... (append).",
  "Bootstrap grid: container → row → col-X. 12-column total.",
  "Write HTML skeleton first, then script. Get a working draft before perfecting.",
];

export default function TipsPage() {
  const [done, setDone] = useState<number[]>([]);
  const toggle = (i: number) =>
    setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));

  return (
    <>
      <PageHeader
        icon="✅"
        title="Exam-Day Tips"
        subtitle="Read once the morning of. Check items off as you internalize them."
        bookmarkId="tips"
      />
      <div className="surface p-2">
        {TIPS.map((t, i) => (
          <motion.button
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => toggle(i)}
            className="flex items-start gap-3 w-full p-3 rounded-lg hover:bg-[var(--color-panel-2)] transition-colors text-left"
          >
            {done.includes(i) ? (
              <CheckCircle2 className="w-5 h-5 text-[var(--color-ok)] shrink-0 mt-0.5" />
            ) : (
              <Circle className="w-5 h-5 text-[var(--color-ink-2)] shrink-0 mt-0.5" />
            )}
            <span
              className={done.includes(i) ? "text-[var(--color-ink-2)] line-through" : "text-[var(--color-ink)]"}
              dangerouslySetInnerHTML={{
                __html: t.replace(/`([^`]+)`/g, '<code>$1</code>'),
              }}
            />
          </motion.button>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-lg font-bold mb-3">Final 30-minute cram</h2>
        <ol className="space-y-2 text-sm text-[var(--color-ink-2)]">
          <li>1. Open <a href="/kodlar" className="text-[var(--color-accent)]">Kodlar</a> → set HARD → fill all blanks from memory</li>
          <li>2. Open <a href="/blanks" className="text-[var(--color-accent)]">Quiz Q17</a> → repeat until perfect</li>
          <li>3. Open <a href="/exercises" className="text-[var(--color-accent)]">Exercise H</a> → write from scratch, run, verify</li>
        </ol>
        <p className="mt-6 text-lg font-semibold brand-gradient inline-block">Good luck. You&apos;ve got this.</p>
      </section>
    </>
  );
}
