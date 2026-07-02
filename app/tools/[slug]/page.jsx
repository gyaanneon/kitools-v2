import Script from "next/script";
import { notFound } from "next/navigation";
import ToolPage from "@/components/ToolPage";
import { tools } from "@/lib/tools";
import toolHtml from "@/lib/tool-html.json";
import "../../legacy.css";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }) {
  return params.then(({ slug }) => {
    const t = tools.find((x) => x.slug === slug);
    if (!t) return {};
    return {
      title: `${t.name} — Free Online Tool`,
      description: t.tagline || `${t.name} — free, fast, no signup. Works right in your browser on KiTools.`,
      keywords: t.keywords,
      alternates: { canonical: `/tools/${t.slug}` },
    };
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const t = tools.find((x) => x.slug === slug);
  if (!t || !toolHtml[slug]) notFound();
  return (
    <ToolPage eyebrow={t.category} title={t.name} intro={t.tagline}>
      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />
      <div className="legacy" dangerouslySetInnerHTML={{ __html: toolHtml[slug] }} />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js" strategy="afterInteractive" />
      <Script src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/3.0.3/jspdf.umd.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.6.347/pdf.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js" strategy="afterInteractive" />
      <Script src="/kitools-legacy.js" strategy="afterInteractive" />
      <Script id="auto-open" strategy="afterInteractive">{`
        document.querySelectorAll('.legacy .card-header').forEach(h=>{
          const b=h.nextElementSibling; if(b) b.classList.add('open');
          const i=h.querySelector('.toggle-icon'); if(i) i.style.display='none';
        });
      `}</Script>
    </ToolPage>
  );
}
