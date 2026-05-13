"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, Lightbulb, FileCode2, CheckCircle2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { CodeBlock } from "./CodeBlock";

export function CodeRunner({
  id,
  title,
  prompt,
  starter,
  solution,
  lang,
}: {
  id: string;
  title: string;
  prompt: string;
  starter: string;
  solution: string;
  lang: "markup" | "javascript";
}) {
  const [code, setCode] = useState(starter);
  const [iframeKey, setIframeKey] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [srcdoc, setSrcdoc] = useState("<body style='font-family:system-ui;color:#444;padding:20px'>Click <b>▶ Run</b> to see output here.</body>");
  const exercises = useStore((s) => s.exercises);
  const toggle = useStore((s) => s.toggleExercise);
  const done = exercises.includes(id);

  function run() {
    const wrapped = /<html|<!DOCTYPE/i.test(code)
      ? code
      : `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>${code}</body></html>`;
    setSrcdoc(wrapped);
    setIframeKey((k) => k + 1);
  }

  function reset() {
    setCode(starter);
  }

  function loadSolution() {
    setCode(solution);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="surface p-5 mb-6"
    >
      <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-lg font-semibold">{title}</h3>
            {done && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-[var(--color-ok)]/10 text-[var(--color-ok)] border border-[var(--color-ok)]/20">
                <CheckCircle2 className="w-3 h-3" /> solved
              </span>
            )}
          </div>
          <p className="mt-1.5 text-sm text-[var(--color-ink-2)]">
            <span className="font-semibold text-[var(--color-ink)]">Task:</span> {prompt}
          </p>
        </div>
        <button
          onClick={() => toggle(id)}
          className={`shrink-0 text-xs px-3 py-1.5 rounded-lg border transition-colors ${
            done
              ? "bg-[var(--color-ok)] text-black border-[var(--color-ok)] font-semibold"
              : "bg-transparent border-[var(--color-border)] text-[var(--color-ink-2)] hover:text-[var(--color-ink)]"
          }`}
        >
          {done ? "✓ solved" : "mark solved"}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-3 mt-3">
        <div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            className="w-full min-h-[300px] bg-[#0a0c12] text-[var(--color-ink)] border border-[var(--color-border)] rounded-xl p-3 font-mono text-[13px] leading-relaxed focus:outline-none focus:border-[var(--color-accent)] resize-y"
          />
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <button
              onClick={run}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[var(--color-ok)] text-black font-semibold text-sm hover:bg-emerald-300 transition-colors"
            >
              <Play className="w-4 h-4 fill-black" /> Run
            </button>
            <button
              onClick={() => setShowSolution((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-panel-2)] text-[var(--color-ink-2)] text-sm hover:text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
            >
              <Lightbulb className="w-4 h-4" /> {showSolution ? "Hide" : "Show"} solution
            </button>
            <button
              onClick={reset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-panel-2)] text-[var(--color-ink-2)] text-sm hover:text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          </div>
        </div>
        <iframe
          key={iframeKey}
          sandbox="allow-scripts allow-modals"
          srcDoc={srcdoc}
          className="bg-white border border-[var(--color-border)] rounded-xl w-full min-h-[300px]"
          title={`Live output for ${title}`}
        />
      </div>

      <AnimatePresence>
        {showSolution && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 overflow-hidden"
          >
            <CodeBlock code={solution} lang={lang} title="Solution" />
            <button
              onClick={loadSolution}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-panel-2)] text-[var(--color-ink-2)] text-sm hover:text-[var(--color-ink)] hover:bg-[var(--color-border)] transition-colors"
            >
              <FileCode2 className="w-4 h-4" /> Load solution into editor
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
