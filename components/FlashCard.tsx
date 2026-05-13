"use client";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store";

export function FlashCard({ idx, term, def }: { idx: number; term: string; def: string }) {
  const defs = useStore((s) => s.defs);
  const toggle = useStore((s) => s.toggleDef);
  const got = defs.includes(idx);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.015, duration: 0.3 }}
      className={`surface surface-hover p-4 relative ${got ? "border-[var(--color-ok)]/40" : ""}`}
    >
      <button
        onClick={() => toggle(idx)}
        className={`absolute top-3 right-3 text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-md border transition-colors ${
          got
            ? "bg-[var(--color-ok)] text-black border-[var(--color-ok)] font-bold"
            : "border-[var(--color-border)] text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
        }`}
      >
        {got ? (
          <span className="flex items-center gap-1">
            <Check className="w-3 h-3" /> got
          </span>
        ) : (
          "mark"
        )}
      </button>
      <div className="font-bold text-[var(--color-accent)] text-base pr-14">{term}</div>
      <div className="mt-1.5 text-sm text-[var(--color-ink-2)] leading-relaxed">{def}</div>
    </motion.div>
  );
}
