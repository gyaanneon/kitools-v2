"use client";
import { useState } from "react";
import Link from "next/link";

export default function HeroCounter() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;

  return (
    <div className="tool-surface p-5 sm:p-6 w-full max-w-md">
      <div className="flex items-center justify-between mb-3">
        <span className="eyebrow">Try one right now</span>
        <span className="text-[0.65rem] font-bold uppercase tracking-widest text-emerald">
          Live
        </span>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste anything here…"
        rows={4}
        className="field resize-none"
        aria-label="Live word counter demo"
      />
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-paper px-4 py-3">
          <p className="result-num text-2xl font-medium text-emerald">{words}</p>
          <p className="text-[0.65rem] uppercase tracking-widest text-muted mt-0.5">Words</p>
        </div>
        <div className="rounded-lg bg-paper px-4 py-3">
          <p className="result-num text-2xl font-medium text-emerald">{chars}</p>
          <p className="text-[0.65rem] uppercase tracking-widest text-muted mt-0.5">Characters</p>
        </div>
      </div>
      <Link
        href="/tools/word-counter"
        className="link-line mt-4 inline-block text-[0.75rem] font-bold uppercase tracking-[0.16em] text-emerald"
      >
        Open the full word counter ─→
      </Link>
    </div>
  );
}
