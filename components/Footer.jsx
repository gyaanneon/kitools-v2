import Link from "next/link";
import { liveTools } from "@/lib/tools";

const socials = [
  { label: "Telegram Deals", emoji: "📢", href: "https://t.me/kimitrend" },
  { label: "WhatsApp", emoji: "💬", href: "https://wa.me/918668748282" },
  { label: "Instagram", emoji: "📸", href: "https://www.instagram.com/dealchuno/" },
  { label: "Facebook", emoji: "📘", href: "https://www.facebook.com/share/18nX4zkXE4/" },
  {
    label: "All Our Links",
    emoji: "🔗",
    href: "https://linktr.ee/dealchuno?utm_source=linktree_profile_share&ltsid=ae5a2664-e056-4f25-b4bc-781d022bfa05",
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70 mt-24">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-1">
            <p className="h-display text-2xl text-paper">
              Ki<span className="text-marigold">Tools</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/50 max-w-[220px]">
              100 free online tools that run entirely in your browser. No accounts,
              no uploads, no nonsense.
            </p>
          </div>
          <div>
            <h4 className="eyebrow mb-4">Popular tools</h4>
            <ul className="space-y-2.5 text-sm">
              {liveTools().slice(0, 5).map((t) => (
                <li key={t.slug}>
                  <Link href={`/tools/${t.slug}`} className="link-line hover:text-paper">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="eyebrow mb-4">Site</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#tools" className="link-line hover:text-paper">All tools</Link></li>
              <li><Link href="/deals" className="link-line hover:text-paper">Deals &amp; Offers</Link></li>
              <li><Link href="/guides" className="link-line hover:text-paper">Quick Guides</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="eyebrow mb-4">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/privacy-policy.html" className="link-line hover:text-paper">Privacy policy</Link></li>
              <li><Link href="/whatsapp-disclosure.html" className="link-line hover:text-paper">WhatsApp disclosure</Link></li>
              <li><a href="mailto:hello@kitools.in" className="link-line hover:text-paper">Contact</a></li>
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
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-[0.72rem] font-bold text-paper/80 transition-colors hover:bg-marigold hover:text-ink hover:border-marigold"
            >
              {s.emoji} {s.label}
            </a>
          ))}
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.7rem] tracking-[0.16em] uppercase text-paper/35">
          <span>© {new Date().getFullYear()} KiTools.in · 100 free tools, zero login</span>
          <span>Made with ❤️ in India</span>
        </div>
        <p className="mt-3 text-center text-[0.68rem] text-paper/30">
          Affiliate links on this site earn us a small commission at no extra cost to you.
        </p>
      </div>
    </footer>
  );
}
