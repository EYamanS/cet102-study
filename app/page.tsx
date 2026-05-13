"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Zap, PencilLine, Code2, BookOpen, Timer, Trash2 } from "lucide-react";

function Github({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
import { useStore } from "@/lib/store";
import { DEFS, QUIZ, EXERCISES } from "@/lib/data";

function Stat({ label, value, total, color = "var(--color-accent)" }: { label: string; value: number; total: number; color?: string }) {
  const pct = total ? Math.round((value / total) * 100) : 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="surface p-5 surface-hover"
    >
      <div className="text-3xl font-black tracking-tight" style={{ color }}>
        {pct}%
      </div>
      <div className="text-sm text-[var(--color-ink-2)] mt-1">
        {label} <span className="text-[var(--color-ink)] font-semibold">{value}/{total}</span>
      </div>
      <div className="mt-3 h-1 rounded-full bg-[var(--color-panel-2)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
    </motion.div>
  );
}

function StepCard({ n, href, icon, title, desc, accent }: { n: number; href: string; icon: React.ReactNode; title: string; desc: string; accent?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: n * 0.05 }}
    >
      <Link
        href={href}
        className={`surface surface-hover p-5 flex items-center gap-4 group block ${accent ? "border-[var(--color-accent)]/40 glow" : ""}`}
      >
        <div className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold ${accent ? "bg-[var(--color-accent)] text-black" : "bg-[var(--color-panel-2)] text-[var(--color-ink)]"}`}>
          {n}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 font-semibold">
            {icon}
            {title}
          </div>
          <div className="text-sm text-[var(--color-ink-2)] mt-0.5">{desc}</div>
        </div>
        <ArrowRight className="w-5 h-5 text-[var(--color-ink-2)] group-hover:text-[var(--color-accent)] group-hover:translate-x-0.5 transition-all" />
      </Link>
    </motion.div>
  );
}

export default function Dashboard() {
  const hydrated = useStore((s) => s.hydrated);
  const defs = useStore((s) => s.defs);
  const blanks = useStore((s) => s.blanks);
  const exercises = useStore((s) => s.exercises);
  const reset = useStore((s) => s.reset);

  const blanksDone = Object.values(blanks).filter(Boolean).length;
  const overallPct = hydrated
    ? Math.round(((defs.length / DEFS.length) + (blanksDone / QUIZ.length) + (exercises.length / EXERCISES.length)) / 3 * 100)
    : 0;

  return (
    <>
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 text-xs text-[var(--color-accent)] font-medium mb-4">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-accent)] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-accent)]" />
          </span>
          Active study session
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05]">
          Ace your <span className="brand-gradient">CET 102</span><br />
          midterm — interactively.
        </h1>
        <p className="mt-4 text-lg text-[var(--color-ink-2)] max-w-2xl">
          Drill the instructor&apos;s exact code with auto-graded fill-in-blanks. Run
          mini coding exercises live. Take a timed mock exam. All progress saves locally.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/kodlar"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-accent)] text-black font-bold hover:bg-[var(--color-accent-2)] transition-colors shadow-lg shadow-[var(--color-accent)]/20"
          >
            <Zap className="w-5 h-5" /> Start with Kodlar (highest yield)
          </Link>
          <Link
            href="/mock"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--color-panel)] border border-[var(--color-border)] hover:border-[var(--color-accent)]/40 transition-colors"
          >
            <Timer className="w-5 h-5" /> Take mock exam
          </Link>
        </div>
      </motion.section>

      {/* STATS */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        <Stat label="Overall" value={overallPct} total={100} color="#fbbf24" />
        <Stat label="Definitions" value={defs.length} total={DEFS.length} color="#60a5fa" />
        <Stat label="Fill-in-blanks" value={blanksDone} total={QUIZ.length} color="#34d399" />
        <Stat label="Coding exercises" value={exercises.length} total={EXERCISES.length} color="#fb7185" />
      </section>

      {/* STUDY PATH */}
      <section className="mb-12">
        <h2 className="text-xl font-bold mb-1">Suggested study path</h2>
        <p className="text-sm text-[var(--color-ink-2)] mb-5">Aim for 1–2 hours. Top to bottom.</p>
        <div className="grid gap-3">
          <StepCard n={1} href="/kodlar" icon={<Zap className="w-4 h-4 text-[var(--color-accent)]" />} title="Memorize Kodlar.docx code" desc="The exam's most likely source. Drill EASY then HARD." accent />
          <StepCard n={2} href="/blanks" icon={<PencilLine className="w-4 h-4" />} title="Fill-in-the-blank quiz" desc="17 questions matching exam format. Focus on Q17." />
          <StepCard n={3} href="/exercises" icon={<Code2 className="w-4 h-4" />} title="Coding exercises D, F, G, H" desc="Write code, click Run, see it execute live." />
          <StepCard n={4} href="/defs" icon={<BookOpen className="w-4 h-4" />} title="Definitions" desc="One-liners for the written portion." />
          <StepCard n={5} href="/mock" icon={<Timer className="w-4 h-4" />} title="Mock exam (30 min)" desc="Once everything else feels solid." />
        </div>
      </section>

      {/* SETTINGS */}
      <section className="surface p-5 mb-8 flex items-center justify-between flex-wrap gap-3">
        <div>
          <div className="font-semibold">Reset progress</div>
          <div className="text-sm text-[var(--color-ink-2)]">Clear all checkboxes, bookmarks, and quiz results.</div>
        </div>
        <button
          onClick={() => { if (confirm("Reset all progress?")) reset(); }}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[var(--color-bad)]/10 border border-[var(--color-bad)]/30 text-[var(--color-bad)] text-sm hover:bg-[var(--color-bad)]/20 transition-colors"
        >
          <Trash2 className="w-4 h-4" /> Reset all
        </button>
      </section>

      <section className="text-center text-sm text-[var(--color-ink-2)]">
        <a href="https://github.com/yaman-wl/cet102-study" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors">
          <Github className="w-4 h-4" /> Open source on GitHub — fork it, share with classmates
        </a>
      </section>
    </>
  );
}
