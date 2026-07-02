"use client";
import { useState } from "react";
import Link from "next/link";
import { tools, categories } from "@/lib/tools";

export default function ToolGrid() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = tools.filter((t) => {
    const okCat = cat === "All" || t.category === cat;
    const hay = (t.name + " " + t.keywords).toLowerCase();
    return okCat && hay.includes(q.toLowerCase());
  });
  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search 100 tools... try emi, pdf, resume"
          className="field sm:max-w-sm"
          aria-label="Search tools"
        />
        <div className="flex flex-wrap gap-2">
          {["All", ...categories.map((c) => c.label)].map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-3 py-1.5 text-[0.7rem] font-extrabold uppercase tracking-wider border-2 border-ink transition-colors ${
                cat === c ? "bg-ink text-white" : "bg-white text-ink hover:bg-amber"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <p className="result-num mt-4 text-sm text-muted font-bold">{list.length} tools</p>
      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((t) => (
          <Link
            key={t.slug}
            href={`/tools/${t.slug}`}
            className="tool-surface group block p-6 h-full transition-transform duration-150 hover:-translate-y-1 hover:shadow-[6px_6px_0_#111]"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="h-display text-lg text-ink">{t.name}</h3>
              <span className="text-amber-deep shrink-0 font-bold">→</span>
            </div>
            <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">{t.tagline}</p>
            <p className="mt-3 text-[0.62rem] font-extrabold uppercase tracking-widest text-amber-deep">{t.category}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
