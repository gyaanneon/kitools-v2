import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function ToolPage({ eyebrow, title, intro, children, seoContent }) {
  return (
    <article className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
      <nav className="text-[0.7rem] uppercase tracking-[0.14em] font-bold text-muted mb-8">
        <Link href="/" className="link-line hover:text-ink">KiTools</Link>
        <span className="mx-2">/</span>
        <Link href="/#tools" className="link-line hover:text-ink">Tools</Link>
      </nav>

      <Reveal>
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h1 className="h-display text-4xl sm:text-5xl">{title}</h1>
        <p className="mt-4 text-muted leading-relaxed max-w-xl font-medium">{intro}</p>
      </Reveal>

      <Reveal delay={100} className="mt-10">
        <div className="tool-surface p-5 sm:p-7">{children}</div>
      </Reveal>

      {seoContent && (
        <Reveal delay={60} className="mt-14">
          {seoContent}
        </Reveal>
      )}
    </article>
  );
}
