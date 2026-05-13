"use client";
import { useEffect, useRef, useState } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-css";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-json";
import { Copy, Check } from "lucide-react";

type Lang = "markup" | "css" | "javascript" | "json" | "none";

export function CodeBlock({ code, lang = "javascript", title }: { code: string; lang?: Lang; title?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (ref.current && lang !== "none") {
      Prism.highlightElement(ref.current);
    }
  }, [code, lang]);

  function doCopy() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="relative my-3 group">
      {title && <h4 className="text-sm font-semibold text-[var(--color-ink)] mb-1">{title}</h4>}
      <button
        onClick={doCopy}
        className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-md bg-[var(--color-panel-2)]/60 border border-[var(--color-border)] text-[var(--color-ink-2)] hover:text-[var(--color-accent)] hover:bg-[var(--color-panel-2)] opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Copy"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-[var(--color-ok)]" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
      <pre className={`language-${lang === "none" ? "none" : lang}`}>
        <code ref={ref} className={`language-${lang === "none" ? "none" : lang}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
