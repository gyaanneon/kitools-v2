import Reveal from "@/components/Reveal";
import sections from "@/lib/sections.json";
import "../legacy.css";

export const metadata = {
  title: "Deals & Offers — Handpicked Savings",
  description: "Handpicked deals, offers and savings across food, shopping, travel and more — updated regularly on KiTools.",
  alternates: { canonical: "/deals" },
};

export default function Deals() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
      <Reveal>
        <p className="eyebrow mb-3">Save money</p>
        <h1 className="h-display text-4xl sm:text-5xl">Deals & Offers</h1>
        <p className="mt-4 text-muted max-w-xl font-medium">
          Handpicked offers we actually checked. Some links are affiliate links —
          they cost you nothing and keep every tool here free.
        </p>
      </Reveal>
      <div className="legacy mt-10" dangerouslySetInnerHTML={{ __html: sections.deals }} />
    </section>
  );
}
