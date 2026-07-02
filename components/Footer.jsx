import Link from "next/link";
import { liveTools } from "@/lib/tools";

const socials = [
  { label: "Facebook", emoji: "📘", href: "https://www.facebook.com/share/18nX4zkXE4/" },
  { label: "Instagram", emoji: "📸", href: "https://www.instagram.com/dealchuno/" },
  { label: "WhatsApp", emoji: "💬", href: "https://wa.me/918668748282" },
  { label: "Telegram Deals", emoji: "📢", href: "https://t.me/kimitrend" },
  { label: "YouTube", emoji: "▶️", href: "https://www.youtube.com/@CHIKABOOWORLD" },
  { label: "X", emoji: "𝕏", href: "https://x.com/gyaanneon" },
  { label: "Reddit", emoji: "👽", href: "https://www.reddit.com/user/kimitrend/" },
  {
    label: "All Our Links",
    emoji: "🔗",
    href: "https://linktr.ee/dealchuno?utm_source=linktree_profile_share&ltsid=ae5a2664-e056-4f25-b4bc-781d022bfa05",
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper mt-24 border-t-[3px] border-ink">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b-2 border-white/15">
          <div className="col-span-2 md:col-span-1">
            <p className="h-display text-2xl text-paper">
              Ki<span className="text-amber">Tools</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/60 max-w-[220px]">
              100 free online tools that run entirely in your browser. No accounts,
              no uploads, no nonsense.
            </p>
          </div>
          <div>
            <h4 className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-amber mb-4">Popular tools</h4>
            <ul className="space-y-2.5 text-sm">
              {liveTools().slice(0, 5).map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="link-line hover:text-amber">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-amber mb-4">Site</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#tools" className="link-line hover:text-amber">All tools</Link></li>
              <li><Link href="/deals" className="link-line hover:text-amber">Deals & offers</Link></li>
              <li><Link href="/guides" className="link-line hover:text-amber">Quick guides</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-amber mb-4">Legal & contact</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/privacy-policy.html" className="link-line hover:text-amber">Privacy policy</Link></li>
              <li><Link href="/whatsapp-disclosure.html" className="link-line hover:text-amber">WhatsApp disclosure</Link></li>
              <li><a href="mailto:hello@kitools.in" className="link-line hover:text-amber">hello@kitools.in</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-center gap-2">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener"
              className="border-2 border-white/25 px-3.5 py-1.5 text-[0.72rem] font-bold text-paper/85 transition-colors hover:bg-amber hover:text-ink hover:border-amber"
            >
              {s.emoji} {s.label}
            </a>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t-2 border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.7rem] tracking-[0.14em] uppercase text-paper/50">
          <span>© {new Date().getFullYear()} KiTools.in · 100 free tools, zero login</span>
          <span>Made with heart in India</span>
        </div>
        <p className="mt-3 text-center text-[0.68rem] text-paper/40">
          Affiliate links on this site earn us a small commission at no extra cost to you.
        </p>
      </div>
    </footer>
  );
}
