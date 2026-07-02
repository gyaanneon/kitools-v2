import Reveal from "@/components/Reveal";
import sections from "@/lib/sections.json";
import "../legacy.css";

export const metadata = {
  title: "Quick Guides — Money & Everyday How-tos",
  description: "Short, practical guides on EMI, SIP, tax, savings and everyday calculations — written for India.",
  alternates: { canonical: "/guides" },
};

export default function Guides() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <Reveal>
        <p className="eyebrow mb-3">Learn fast</p>
        <h1 className="h-display text-4xl sm:text-5xl">Quick Guides</h1>
        <p className="mt-4 text-muted max-w-xl font-medium">Two-minute reads that pair with the tools.</p>
      </Reveal>
      <div className="legacy mt-10" dangerouslySetInnerHTML={{ __html: sections.guides }} />
    </section>
  );
}
