import type { MetadataRoute } from "next";
import { angelCards, cardPath, katinaCards, tarotCards } from "@/data";
import { spreads } from "@/lib/spreads";
import { SITE, absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.published);
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "monthly",
    priority,
  });

  return [
    entry("/", 1),
    entry("/tarot", 0.9),
    entry("/tarot/kartlar", 0.9),
    entry("/melek", 0.8),
    entry("/katina", 0.8),
    ...spreads.map((s) => entry(`/tarot/${s.slug}`, 0.8)),
    ...tarotCards.map((c) => entry(cardPath(c), 0.7)),
    ...angelCards.map((c) => entry(cardPath(c), 0.5)),
    ...katinaCards.map((c) => entry(cardPath(c), 0.5)),
    entry("/tarot-nedir", 0.7),
    entry("/nasil-calisir", 0.7),
    entry("/kelt-haci-nasil-okunur", 0.7),
    entry("/hakkimizda", 0.3),
    entry("/iletisim", 0.3),
    entry("/gizlilik", 0.3),
    entry("/cerez-politikasi", 0.3),
  ];
}
