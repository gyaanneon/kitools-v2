const chips = [
  { label: "Flipkart", emoji: "🛍", href: "https://fktr.in/hS4ok0w" },
  { label: "AJIO", emoji: "👗", href: "https://ajiio.in/zj9NmX1" },
  { label: "Myntra", emoji: "👠", href: "https://myntr.it/gmVEjLz" },
  { label: "Nykaa Beauty", emoji: "💄", href: "https://extp.in/jXJnlt" },
  { label: "Shopsy", emoji: "🏷", href: "https://bitli.in/smQOcU2" },
  { label: "Reliance Digital", emoji: "📺", href: "https://bitli.in/1Yd4xKK" },
];

export default function AffBanner() {
  return (
    <div className="bg-amber border-b-[3px] border-ink px-5 py-6 text-center">
      <p className="text-[0.85rem] sm:text-sm font-extrabold uppercase tracking-wide text-ink">
        Shop & save · earn cashback on every order
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {chips.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="nofollow noopener"
            className="border-2 border-ink bg-white px-4 py-2 text-[0.82rem] font-bold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            {c.emoji} {c.label}
          </a>
        ))}
      </div>
      <p className="mt-3 text-[0.72rem] text-ink/70">
        We may earn a commission when you shop through links on this page, at no extra cost to you.
      </p>
    </div>
  );
}
