"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, RotateCcw, Eye, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";

export function BlankFill({
  id,
  parts,
  title,
  onComplete,
}: {
  id: string;
  parts: string[];
  title?: string;
  onComplete?: () => void;
}) {
  const blanks = useStore((s) => s.blanks);
  const markBlank = useStore((s) => s.markBlank);
  const done = blanks[id] === true;

  const inputCount = Math.floor(parts.length / 2);
  const [values, setValues] = useState<string[]>(Array(inputCount).fill(""));
  const [results, setResults] = useState<("ok" | "bad" | null)[]>(Array(inputCount).fill(null));
  const [wrongs, setWrongs] = useState<{ idx: number; answer: string }[]>([]);
  const [checked, setChecked] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  function getAnswer(blankIdx: number) {
    return parts[blankIdx * 2 + 1];
  }

  function update(idx: number, val: string) {
    const next = [...values];
    next[idx] = val;
    setValues(next);
  }

  function check() {
    const next: ("ok" | "bad")[] = [];
    const ws: { idx: number; answer: string }[] = [];
    let allOk = true;
    for (let i = 0; i < inputCount; i++) {
      const ans = getAnswer(i);
      const got = values[i].trim();
      const accepts = ans.split("|");
      const ok = accepts.includes(got);
      next.push(ok ? "ok" : "bad");
      if (!ok) {
        allOk = false;
        ws.push({ idx: i + 1, answer: ans });
      }
    }
    setResults(next);
    setWrongs(ws);
    setChecked(true);
    if (allOk) {
      markBlank(id, true);
      onComplete?.();
    }
  }

  function reveal() {
    const next: ("ok" | "bad")[] = [];
    const nextVals: string[] = [];
    for (let i = 0; i < inputCount; i++) {
      nextVals.push(getAnswer(i).split("|")[0]);
      next.push("ok");
    }
    setValues(nextVals);
    setResults(next);
    setWrongs([]);
    setChecked(true);
  }

  function reset() {
    setValues(Array(inputCount).fill(""));
    setResults(Array(inputCount).fill(null));
    setWrongs([]);
    setChecked(false);
  }

  function focusNext(idx: number) {
    if (idx + 1 < inputCount) {
      inputRefs.current[idx + 1]?.focus();
    }
  }

  // Auto-resize blank inputs to content
  useEffect(() => {
    inputRefs.current.forEach((el, i) => {
      if (!el) return;
      const ans = getAnswer(i);
      const w = Math.max(ans.length + 1, 4);
      el.style.width = `${w}ch`;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputCount]);

  let blankIdx = 0;
  const rendered: React.ReactNode[] = [];
  parts.forEach((part, i) => {
    if (i % 2 === 0) {
      rendered.push(<span key={`t-${i}`} className="whitespace-pre-wrap break-words">{part}</span>);
    } else {
      const idx = blankIdx;
      const cls = results[idx] === "ok" ? "ok" : results[idx] === "bad" ? "bad" : "";
      rendered.push(
        <input
          key={`b-${i}`}
          ref={(el) => { inputRefs.current[idx] = el; }}
          className={`blank ${cls}`}
          value={values[idx]}
          onChange={(e) => update(idx, e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              if (e.shiftKey) check();
              else focusNext(idx);
            }
          }}
          autoComplete="off"
          spellCheck={false}
          aria-label={`Blank ${idx + 1}`}
        />,
      );
      blankIdx++;
    }
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="surface p-5 mb-5"
    >
      <div className="flex items-center gap-2 mb-3">
        {title && <h3 className="text-lg font-semibold text-[var(--color-info)]">{title}</h3>}
        {done && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-[var(--color-ok)]/10 text-[var(--color-ok)] border border-[var(--color-ok)]/20">
            <CheckCircle2 className="w-3 h-3" /> solved
          </span>
        )}
      </div>
      <div className="font-mono text-sm leading-relaxed bg-[#0a0c12] border border-[var(--color-border)] rounded-xl p-4 overflow-x-auto">
        {rendered}
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <button
          onClick={check}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[var(--color-accent)] text-black font-semibold text-sm hover:bg-[var(--color-accent-2)] transition-colors"
        >
          <Sparkles className="w-4 h-4" /> Check
        </button>
        <button
          onClick={reveal}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-panel-2)] text-[var(--color-ink-2)] text-sm hover:text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
        >
          <Eye className="w-4 h-4" /> Reveal
        </button>
        <button
          onClick={reset}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-panel-2)] text-[var(--color-ink-2)] text-sm hover:text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
        >
          <RotateCcw className="w-4 h-4" /> Reset
        </button>
        <span className="ml-auto text-xs text-[var(--color-ink-2)]">Hit <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-[var(--color-panel-2)] border border-[var(--color-border)]">Enter</kbd> to jump · <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-[var(--color-panel-2)] border border-[var(--color-border)]">Shift+Enter</kbd> to check</span>
      </div>
      <AnimatePresence>
        {checked && wrongs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 p-3 bg-[var(--color-bad)]/5 border border-[var(--color-bad)]/20 rounded-lg text-sm"
          >
            <span className="font-medium text-[var(--color-bad)]">Correct answers:</span>{" "}
            {wrongs.map((w, i) => (
              <span key={i} className="mr-2">
                <span className="text-[var(--color-ink-2)]">#{w.idx} →</span>{" "}
                <code className="text-[var(--color-accent)]">{w.answer.split("|")[0]}</code>
              </span>
            ))}
          </motion.div>
        )}
        {checked && wrongs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="mt-3 p-3 bg-[var(--color-ok)]/5 border border-[var(--color-ok)]/20 rounded-lg text-sm text-[var(--color-ok)] font-medium"
          >
            🎉 All correct — locked in.
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
