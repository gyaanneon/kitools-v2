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
    <header className="sticky top-0 z-50 bg-paper border-b-[3px] border-ink">
      <div className="mx-auto max-w-6xl px-5 py-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 select-none">
            <span className="h-display text-[1.6rem] text-ink">Ki</span>
            <span className="h-display text-[1.6rem] text-amber-deep">Tools</span>
            <span className="ml-1 hidden sm:inline-block chip-outline px-2 py-0.5 text-[0.6rem] tracking-[0.14em] uppercase">
              100 tools
            </span>
          </Link>
          <nav className="flex items-center gap-5 text-[0.8rem] font-bold uppercase tracking-wide">
            <Link href="/deals" className="link-line text-ink hover:text-amber-deep">Deals</Link>
            <Link href="/guides" className="link-line hidden sm:inline text-ink hover:text-amber-deep">Guides</Link>
            <Link href="/#tools" className="btn-amber px-4 py-2 text-[0.72rem]">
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
              className="chip-outline px-3 py-1.5 text-[0.72rem] transition-colors hover:bg-amber"
            >
              {s.emoji} {s.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
