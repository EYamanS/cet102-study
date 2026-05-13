"use client";
import { useEffect, useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Timer, AlertTriangle, Trophy } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { useStore } from "@/lib/store";
import { QUIZ, EXERCISES } from "@/lib/data";

export default function MockPage() {
  const mock = useStore((s) => s.mock);
  const setMock = useStore((s) => s.setMock);
  const hydrated = useStore((s) => s.hydrated);
  const [now, setNow] = useState(Date.now());
  const [inputs, setInputs] = useState<Record<number, Record<number, string>>>({});
  const [code, setCode] = useState("");

  useEffect(() => {
    if (!mock?.active) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [mock?.active]);

  useEffect(() => {
    if (mock?.active && mock.endTime - now <= 0) submit(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);

  useEffect(() => {
    if (mock?.active) setCode(EXERCISES[mock.exIdx].starter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mock?.active]);

  function start() {
    const ids = QUIZ.map((_, i) => i).sort(() => Math.random() - 0.5).slice(0, 8);
    const exIdx = Math.floor(Math.random() * EXERCISES.length);
    setMock({
      active: true,
      qIds: ids,
      exIdx,
      endTime: Date.now() + 30 * 60 * 1000,
    });
    setInputs({});
  }

  function submit(timedOut = false) {
    if (!mock?.active) return;
    let correct = 0;
    let total = 0;
    mock.qIds.forEach((qi, qIdx) => {
      const q = QUIZ[qi];
      const blanks = q.parts.filter((_, i) => i % 2 === 1);
      blanks.forEach((ans, bi) => {
        total++;
        const val = (inputs[qIdx]?.[bi] || "").trim();
        if (ans.split("|").includes(val)) correct++;
      });
    });
    setMock({
      ...mock,
      active: false,
      lastScore: correct,
      lastTotal: total,
    });
    alert((timedOut ? "⏰ Time's up!\n" : "") + `Score: ${correct} / ${total}\n(Coding answer not auto-graded — compare to solution.)`);
  }

  const timeLeft = mock?.active ? Math.max(0, mock.endTime - now) : 0;
  const min = Math.floor(timeLeft / 60000);
  const sec = Math.floor((timeLeft % 60000) / 1000);
  const lowTime = timeLeft < 5 * 60 * 1000;

  const lastScore = mock?.lastScore;
  const lastTotal = mock?.lastTotal;

  if (!hydrated) {
    return (
      <PageHeader icon="⏱️" title="Mock Exam" bookmarkId="mock" />
    );
  }

  if (!mock?.active) {
    return (
      <>
        <PageHeader
          icon="⏱️"
          title="Mock Exam"
          subtitle="30-minute timed simulation: 8 random fill-in-blanks + 1 random coding exercise."
          bookmarkId="mock"
        />

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="surface p-6 mb-6"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[var(--color-accent)] shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold mb-1">Rules</h3>
              <ul className="text-sm text-[var(--color-ink-2)] space-y-1 list-disc list-inside">
                <li>No peeking at other tabs or notes.</li>
                <li>No CMD+F / Ctrl+F to search this page.</li>
                <li>30 minutes. Timer is strict.</li>
                <li>The coding answer is not auto-graded — compare yourself.</li>
              </ul>
            </div>
          </div>
        </motion.div>

        {lastScore !== undefined && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="surface p-5 mb-6 flex items-center gap-4"
          >
            <Trophy className="w-8 h-8 text-[var(--color-accent)]" />
            <div>
              <div className="text-2xl font-bold">
                Last attempt: {lastScore}/{lastTotal}
              </div>
              <div className="text-sm text-[var(--color-ink-2)]">
                That&apos;s {lastTotal ? Math.round((lastScore / lastTotal) * 100) : 0}%
              </div>
            </div>
          </motion.div>
        )}

        <button
          onClick={start}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-accent)] text-black font-bold text-lg hover:bg-[var(--color-accent-2)] transition-colors shadow-lg shadow-[var(--color-accent)]/20"
        >
          <Play className="w-5 h-5 fill-black" /> Start 30-min exam
        </button>
      </>
    );
  }

  // Active exam
  const ex = EXERCISES[mock.exIdx];
  return (
    <>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6 pb-5 border-b border-[var(--color-border)] sticky top-0 bg-[var(--color-bg)]/95 backdrop-blur-md z-30 py-3">
        <h1 className="text-2xl font-bold flex items-center gap-2">⏱️ Mock Exam</h1>
        <motion.div
          animate={lowTime ? { scale: [1, 1.05, 1] } : {}}
          transition={{ repeat: Infinity, duration: 1 }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-2xl font-bold ${
            lowTime ? "bg-[var(--color-bad)]/15 text-[var(--color-bad)] border border-[var(--color-bad)]/30" : "bg-[var(--color-panel)] text-[var(--color-accent)] border border-[var(--color-border)]"
          }`}
        >
          <Timer className="w-5 h-5" />
          {String(min).padStart(2, "0")}:{String(sec).padStart(2, "0")}
        </motion.div>
      </div>

      {mock.qIds.map((qi, qIdx) => {
        const q = QUIZ[qi];
        let blankIdx = 0;
        return (
          <div key={qIdx} className="surface p-5 mb-4">
            <div className="text-sm text-[var(--color-accent)] font-semibold mb-2">
              {qIdx + 1}. {q.title}
            </div>
            <div className="font-mono text-sm bg-[#0a0c12] border border-[var(--color-border)] rounded-xl p-4 overflow-x-auto">
              {q.parts.map((part, i) => {
                if (i % 2 === 0) {
                  return <span key={i} className="whitespace-pre-wrap">{part}</span>;
                }
                const idx = blankIdx;
                const ans = part;
                blankIdx++;
                const w = Math.max(ans.length + 1, 4);
                return (
                  <input
                    key={i}
                    className="blank"
                    style={{ width: `${w}ch` }}
                    value={inputs[qIdx]?.[idx] || ""}
                    onChange={(e) =>
                      setInputs((p) => ({
                        ...p,
                        [qIdx]: { ...(p[qIdx] || {}), [idx]: e.target.value },
                      }))
                    }
                    autoComplete="off"
                    spellCheck={false}
                  />
                );
              })}
            </div>
          </div>
        );
      })}

      <div className="surface p-5 mb-4">
        <div className="text-sm text-[var(--color-accent)] font-semibold mb-2">
          {mock.qIds.length + 1}. {ex.title}
        </div>
        <p className="text-sm text-[var(--color-ink-2)] mb-3">{ex.prompt}</p>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          spellCheck={false}
          className="w-full min-h-[260px] bg-[#0a0c12] text-[var(--color-ink)] border border-[var(--color-border)] rounded-xl p-3 font-mono text-[13px] leading-relaxed focus:outline-none focus:border-[var(--color-accent)] resize-y"
        />
      </div>

      <button
        onClick={() => submit(false)}
        className="px-6 py-3 rounded-xl bg-[var(--color-ok)] text-black font-bold text-lg hover:bg-emerald-300 transition-colors shadow-lg shadow-[var(--color-ok)]/20"
      >
        Submit exam
      </button>
    </>
  );
}
