import Link from "next/link";
import type { Metadata } from "next";
import { spreads } from "@/lib/spreads";
import { spreadContent } from "@/data/spread-content";
import type { SpreadTopic } from "@/data/types";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Ücretsiz Tarot Falı: 15 Online Tarot Açılımı",
  description:
    "Ücretsiz online tarot falı: tek kart, 3 kart, Kelt Haçı, At Nalı ve 15 açılım. Aşk, kariyer ve genel konularda kartlarını kendin seç. Üyelik yok.",
  path: "/tarot",
});

const topics: { id: SpreadTopic; title: string; text: string }[] = [
  { id: "ask", title: "Aşk Açılımları", text: "İlişkiler, duygular ve kalbinden geçenler için açılımlar." },
  { id: "kariyer", title: "Kariyer Açılımları", text: "İş, para ve gelecek planların için açılımlar." },
  { id: "genel", title: "Genel Açılımlar", text: "Günün mesajı ve hayatın genel akışı için açılımlar." },
];

export default function TarotIndexPage() {
  return (
    <main id="icerik" className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 md:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Tarot açılımları",
          itemListElement: spreads.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/tarot/${s.slug}`),
            name: s.name,
          })),
        }}
      />
      <Breadcrumbs items={[{ name: "Tarot Açılımları", href: "/tarot" }]} />
      <h1 className="font-display text-3xl font-bold text-gold-400 md:text-4xl">
        Ücretsiz Online Tarot Açılımları
      </h1>
      <p className="mt-4 max-w-3xl text-xl leading-relaxed text-sand-200">
        Bir açılım seç, kartları karıştır ve içinden seni çağıran kartları kendin çek. Her açılımın sayfasında pozisyonların
        anlamını, nasıl okunacağını ve sık sorulan soruları bulursun. Üyelik gerekmez, hiçbir şey kaydedilmez. Çıkan
        kartların anlamı için <Link href="/tarot/kartlar" className="underline underline-offset-4">78 tarot kartı rehberine</Link> bakabilirsin.
      </p>

      {topics.map((t) => {
        const list = spreads.filter((s) => spreadContent[s.slug]?.topics.includes(t.id));
        return (
          <section key={t.id} id={t.id} className="mt-12" aria-labelledby={`t-${t.id}`}>
            <h2 id={`t-${t.id}`} className="font-display text-2xl tracking-[0.06em] text-gold-400">
              {t.title}
            </h2>
            <p className="mt-1 text-lg text-sand-300">{t.text}</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {list.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/tarot/${s.slug}`}
                    className="flex h-full min-h-[88px] flex-col justify-between border border-gold-800 bg-gradient-to-b from-[#2e1a0c] to-night-800 p-4 hover:border-gold-400"
                  >
                    <span className="font-display text-base tracking-[0.06em] text-gold-400">{s.name}</span>
                    <span className="mt-1 text-base text-sand-300">{s.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
