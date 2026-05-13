"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Star, Menu, X } from "lucide-react";
import { useState, useMemo } from "react";
import { SECTIONS, DEFS, QUIZ, EXERCISES } from "@/lib/data";
import { useStore } from "@/lib/store";

export function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const defs = useStore((s) => s.defs);
  const blanks = useStore((s) => s.blanks);
  const exercises = useStore((s) => s.exercises);
  const bookmarks = useStore((s) => s.bookmarks);
  const hydrated = useStore((s) => s.hydrated);

  const totalPct = useMemo(() => {
    if (!hydrated) return 0;
    const defsPct = (defs.length / DEFS.length) * 100;
    const blanksDone = Object.values(blanks).filter(Boolean).length;
    const blanksPct = (blanksDone / QUIZ.length) * 100;
    const exPct = (exercises.length / EXERCISES.length) * 100;
    return Math.round((defsPct + blanksPct + exPct) / 3);
  }, [defs, blanks, exercises, hydrated]);

  const groups = {
    core: SECTIONS.filter((s) => s.group === "core"),
    cheatsheet: SECTIONS.filter((s) => s.group === "cheatsheet"),
    extra: SECTIONS.filter((s) => s.group === "extra"),
  };

  function NavGroup({ label, items }: { label: string; items: typeof SECTIONS }) {
    return (
      <div className="mb-3">
        <div className="px-3 mb-1.5 text-[10px] uppercase tracking-widest text-[var(--color-ink-2)]/60 font-semibold">
          {label}
        </div>
        {items.map((s) => {
          const active = pathname === s.href;
          return (
            <Link
              key={s.id}
              href={s.href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${
                active
                  ? "bg-gradient-to-r from-[var(--color-accent)]/15 to-transparent text-[var(--color-ink)] border border-[var(--color-accent)]/20"
                  : "text-[var(--color-ink-2)] hover:bg-[var(--color-panel-2)] hover:text-[var(--color-ink)] border border-transparent"
              }`}
            >
              <span className="text-base w-5 text-center">{s.icon}</span>
              <span>{s.label}</span>
              {active && (
                <motion.div
                  layoutId="active-dot"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"
                />
              )}
            </Link>
          );
        })}
      </div>
    );
  }

  const sidebarContent = (
    <>
      <Link href="/" className="flex items-center gap-2.5 px-2 mb-5 group" onClick={() => setOpen(false)}>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--color-accent)] to-orange-500 flex items-center justify-center text-black font-black text-lg shadow-lg shadow-[var(--color-accent)]/20">
          C
        </div>
        <div>
          <div className="text-sm font-bold tracking-wide">
            CET 102 · <span className="brand-gradient">STUDY</span>
          </div>
          <div className="text-[10px] text-[var(--color-ink-2)]">by Yaman</div>
        </div>
      </Link>

      <div className="px-3 mb-5">
        <div className="flex justify-between items-baseline mb-1.5">
          <span className="text-[10px] uppercase tracking-widest text-[var(--color-ink-2)]/70">Progress</span>
          <span className="text-xs font-semibold text-[var(--color-accent)]">{totalPct}%</span>
        </div>
        <div className="h-1.5 rounded-full bg-[var(--color-panel-2)] overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${totalPct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-[var(--color-accent)] to-orange-400 rounded-full"
          />
        </div>
      </div>

      <NavGroup label="Drill" items={groups.core} />
      <NavGroup label="Cheatsheets" items={groups.cheatsheet} />
      <NavGroup label="Exam" items={groups.extra} />

      {bookmarks.length > 0 && (
        <div className="mt-2 px-3">
          <div className="text-[10px] uppercase tracking-widest text-[var(--color-ink-2)]/60 font-semibold mb-1.5 flex items-center gap-1">
            <Star className="w-3 h-3 fill-[var(--color-accent)] text-[var(--color-accent)]" /> Bookmarks
          </div>
          <div className="flex flex-wrap gap-1">
            {bookmarks.map((id) => {
              const s = SECTIONS.find((x) => x.id === id);
              if (!s) return null;
              return (
                <Link
                  key={id}
                  href={s.href}
                  onClick={() => setOpen(false)}
                  className="text-xs px-2 py-1 rounded-md bg-[var(--color-panel-2)] text-[var(--color-ink-2)] hover:text-[var(--color-accent)] transition-colors"
                >
                  {s.icon} {s.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(true)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 rounded-lg bg-[var(--color-panel)] border border-[var(--color-border)]"
        aria-label="Open menu"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-[var(--color-panel)]/80 backdrop-blur-xl border-r border-[var(--color-border)] overflow-y-auto p-4 transition-transform ${
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          className="lg:hidden absolute top-3 right-3 p-1.5 text-[var(--color-ink-2)]"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
        {sidebarContent}
      </aside>
    </>
  );
}
