import { Sparkles } from "lucide-react";

function Github({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export function BrandFooter() {
  return (
    <footer className="mt-20 mb-6 pt-8 border-t border-[var(--color-border)]">
      <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-[var(--color-ink-2)]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--color-accent)]" />
          <span>Made with care by <a href="https://github.com/yaman-wl" className="brand-gradient font-bold" target="_blank" rel="noopener noreferrer">Yaman</a></span>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/yaman-wl/cet102-study" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[var(--color-accent)] transition-colors">
            <Github className="w-4 h-4" />
            <span>Open source · star on GitHub</span>
          </a>
        </div>
      </div>
      <div className="text-xs text-[var(--color-ink-2)]/60 mt-3 text-center">
        Built for CET 102 students preparing for midterms. Free forever. MIT licensed.
      </div>
    </footer>
  );
}

export function BrandBadge() {
  return (
    <a
      href="https://github.com/yaman-wl"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-2)] hover:text-[var(--color-accent)] transition-colors"
    >
      by <span className="brand-gradient font-bold">Yaman</span>
    </a>
  );
}
