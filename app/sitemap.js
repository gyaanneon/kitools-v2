import { tools } from "@/lib/tools";
export default function sitemap() {
  const base = "https://kitools.in";
  return [
    { url: base, priority: 1 },
    { url: `${base}/deals`, priority: 0.8 },
    { url: `${base}/guides`, priority: 0.8 },
    ...tools.map((t) => ({ url: `${base}/tools/${t.slug}`, priority: 0.7 })),
  ];
}
