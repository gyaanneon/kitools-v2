import Link from "next/link";
import { liveTools } from "@/lib/tools";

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
              Free online tools that run entirely in your browser. No accounts,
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
              <li><Link href="/privacy" className="link-line hover:text-paper">Privacy policy</Link></li>
              <li><Link href="/disclosure" className="link-line hover:text-paper">Affiliate disclosure</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.7rem] tracking-[0.16em] uppercase text-paper/35">
          <span>© {new Date().getFullYear()} KiTools.in</span>
          <span>Made in India · Works everywhere</span>
        </div>
      </div>
    </footer>
  );
}
