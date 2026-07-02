"use client";
import { useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState("");

  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const sentences = trimmed ? (trimmed.match(/[.!?]+(\s|$)/g) || []).length || 1 : 0;
  const readMins = Math.max(words > 0 ? 1 : 0, Math.round(words / 200));

  const stats = [
    { label: "Words", value: words },
    { label: "Characters", value: chars },
    { label: "No spaces", value: charsNoSpace },
    { label: "Sentences", value: sentences },
    { label: "Read time", value: `${readMins} min` },
  ];

  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste your text here…"
        rows={9}
        className="field resize-y"
        aria-label="Text to count"
        autoFocus
      />
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-paper px-3 py-3 text-center">
            <p className="result-num text-xl font-medium text-emerald">{s.value}</p>
            <p className="text-[0.6rem] uppercase tracking-widest text-muted mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <button
        onClick={() => setText("")}
        className="mt-5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-muted hover:text-ink transition-colors"
      >
        Clear text
      </button>
    </div>
  );
}
