"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
      aria-label={label}
      className="inline-flex h-10 items-center gap-1.5 rounded-md border border-hairline bg-transparent px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-ink hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] active:scale-[0.97]"
    >
      <ArrowUp className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
