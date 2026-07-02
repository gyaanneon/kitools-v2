import Link from "next/link";
import Reveal from "@/components/Reveal";
import HeroCounter from "@/components/HeroCounter";
import AffBanner from "@/components/AffBanner";
import { tools, categories } from "@/lib/tools";
import ToolGrid from "@/components/ToolGrid";

export default function Home() {
  return (
    <>
      <AffBanner />

      {/* ---------- HERO ---------- */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <p className="eyebrow mb-5">Free. No signup. Nothing leaves your browser.</p>
            <h1 className="h-display text-[2.8rem] sm:text-6xl text-ink">
              Tools that
              <br />
              just work.
            </h1>
            <p className="mt-6 text-lg text-muted leading-relaxed max-w-md font-medium">
              100 free calculators, converters and generators. Open one, get your
              answer, get on with your day.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <Link href="#tools" className="btn-amber px-7 py-3.5 text-[0.78rem]">
                Browse all tools
              </Link>
              <span className="result-num text-sm text-muted font-bold">
                0 ads inside tools · 0 data stored
              </span>
            </div>
          </Reveal>
          <Reveal delay={150} className="flex lg:justify-end">
            <HeroCounter />
          </Reveal>
        </div>
      </section>

      {/* ---------- CATEGORIES ---------- */}
      <section id="categories" className="bg-paper-deep border-y-[3px] border-ink">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <Reveal>
            <p className="eyebrow mb-3">Categories</p>
            <h2 className="h-display text-3xl sm:text-4xl">Find it by what you need done.</h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-3 gap-6">
            {categories.map((c, i) => {
              const count = tools.filter((t) => t.category === c.id).length;
              return (
                <Reveal key={c.id} delay={i * 100}>
                  <Link
                    href="#tools"
                    className="tool-surface block p-6 transition-transform duration-150 hover:-translate-y-1 hover:shadow-[6px_6px_0_#111]"
                  >
                    <p className="h-display text-xl text-ink">{c.label}</p>
                    <p className="result-num mt-2 text-sm text-muted font-bold">{count} tools</p>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- TOOL GRID ---------- */}
      <section id="tools" className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <p className="eyebrow mb-3">The collection</p>
          <h2 className="h-display text-3xl sm:text-4xl">Every tool, one click deep.</h2>
        </Reveal>
        <div className="mt-10">
          <ToolGrid />
        </div>
      </section>

      {/* ---------- CLOSING ---------- */}
      <section className="bg-ink border-t-[3px] border-ink">
        <div className="mx-auto max-w-6xl px-5 py-20 text-center">
          <Reveal>
            <h2 className="h-display text-3xl sm:text-4xl text-paper max-w-xl mx-auto">
              New tools land here <span className="text-amber">every week.</span>
            </h2>
            <Link href="#tools" className="link-line mt-8 inline-block text-[0.78rem] font-extrabold uppercase tracking-[0.14em] text-paper">
              Start with the collection →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
