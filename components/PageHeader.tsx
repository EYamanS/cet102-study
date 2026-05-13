"use client";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";

export function PageHeader({
  icon,
  title,
  subtitle,
  bookmarkId,
  pill,
}: {
  icon?: string;
  title: string;
  subtitle?: string;
  bookmarkId?: string;
  pill?: string;
}) {
  const bookmarks = useStore((s) => s.bookmarks);
  const toggle = useStore((s) => s.toggleBookmark);
  const isBookmarked = bookmarkId ? bookmarks.includes(bookmarkId) : false;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="mb-8 pb-5 border-b border-[var(--color-border)]"
    >
      <div className="flex items-center gap-3 flex-wrap">
        {icon && <span className="text-3xl">{icon}</span>}
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
        {pill && (
          <span className="inline-flex items-center px-2.5 py-1 text-xs font-medium rounded-full bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/20">
            {pill}
          </span>
        )}
        {bookmarkId && (
          <button
            onClick={() => toggle(bookmarkId)}
            className="ml-auto p-2 rounded-lg hover:bg-[var(--color-panel-2)] transition-colors"
            aria-label="Bookmark"
          >
            <Star className={`w-5 h-5 ${isBookmarked ? "fill-[var(--color-accent)] text-[var(--color-accent)]" : "text-[var(--color-ink-2)]"}`} />
          </button>
        )}
      </div>
      {subtitle && <p className="mt-2 text-[var(--color-ink-2)] max-w-3xl">{subtitle}</p>}
    </motion.div>
  );
}
