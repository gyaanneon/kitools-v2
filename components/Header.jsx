import Link from "next/link";

const socials = [
  { label: "Facebook", emoji: "📘", href: "https://www.facebook.com/share/18nX4zkXE4/" },
  { label: "Instagram", emoji: "📸", href: "https://www.instagram.com/dealchuno/" },
  { label: "WhatsApp", emoji: "💬", href: "https://wa.me/918668748282" },
  { label: "Telegram", emoji: "📢", href: "https://t.me/kimitrend" },
  { label: "YouTube", emoji: "▶️", href: "https://www.youtube.com/@CHIKABOOWORLD" },
  { label: "X", emoji: "𝕏", href: "https://x.com/gyaanneon" },
  { label: "Reddit", emoji: "👽", href: "https://www.reddit.com/user/kimitrend/" },
  {
    label: "All Links",
    emoji: "🔗",
    href: "https://linktr.ee/dealchuno?utm_source=linktree_profile_share&ltsid=ae5a2664-e056-4f25-b4bc-781d022bfa05",
  },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-paper/85 backdrop-blur-md border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-1 select-none">
            <span className="h-display text-[1.35rem] text-ink">Ki</span>
            <span className="h-display text-[1.35rem] text-emerald">Tools</span>
            <span className="ml-2 hidden sm:inline text-[0.6rem] font-bold tracking-[0.28em] uppercase text-muted">
              100 tools · Free · No signup
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-[0.8rem] font-semibold tracking-wide">
            <Link href="/deals" className="link-line text-ink/80 hover:text-ink">Deals</Link>
            <Link href="/guides" className="link-line hidden sm:inline text-ink/80 hover:text-ink">Guides</Link>
            <Link
              href="/#tools"
              className="rounded-full bg-emerald px-4 py-2 text-white text-[0.72rem] font-bold tracking-[0.14em] uppercase transition-colors hover:bg-emerald-deep"
            >
              Start using
            </Link>
          </nav>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-center">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener"
              className="rounded-full border border-emerald/25 bg-emerald/5 px-3.5 py-1.5 text-[0.72rem] font-bold text-emerald transition-colors hover:bg-emerald hover:text-white"
            >
              {s.emoji} {s.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
