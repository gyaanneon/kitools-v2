const chips = [
  { label: "Flipkart", emoji: "🛍", href: "https://fktr.in/hS4ok0w" },
  { label: "AJIO", emoji: "👗", href: "https://ajiio.in/zj9NmX1" },
  { label: "Myntra", emoji: "👠", href: "https://myntr.it/gmVEjLz" },
  { label: "Foxtale", emoji: "🧴", href: "https://bitli.in/0WcoIdg" },
  { label: "Shopsy", emoji: "🏷", href: "https://bitli.in/smQOcU2" },
  { label: "Reliance Digital", emoji: "📺", href: "https://bitli.in/1Yd4xKK" },
];

export default function AffBanner() {
  return (
    <div className="bg-gradient-to-r from-marigold to-[#DE6A16] px-5 py-6 text-center">
      <p className="text-[0.8rem] sm:text-sm font-extrabold tracking-wide text-[#3a2a00]">
        🛒 SHOP &amp; SAVE · EARN CASHBACK ON EVERY ORDER
      </p>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {chips.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="nofollow noopener"
            className="rounded-full bg-white/90 px-4 py-2 text-[0.82rem] font-bold text-[#3a2a00] shadow-sm transition-colors hover:bg-ink hover:text-white"
          >
            {c.emoji} {c.label}
          </a>
        ))}
      </div>
      <p className="mt-3 text-[0.72rem] text-[#3a2a00]/70">
        We may earn a commission when you shop through links on this page, at no extra cost to you.
      </p>
    </div>
  );
}
