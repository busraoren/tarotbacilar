import Link from "next/link";
import type { Metadata } from "next";
import { cardPath, tarotCards } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardFace from "@/components/CardFace";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "78 Tarot Kartı Anlamı: Büyük ve Küçük Arkana",
  description:
    "78 tarot kartının tek tek anlamı: Büyük Arkana, Kupa, Değnek, Kılıç ve Tılsım kartlarının genel, aşk ve kariyer yorumları. Ücretsiz ve üyeliksiz.",
  path: "/tarot/kartlar",
});

const groups = ["Büyük Arkana", "Kupa", "Değnek", "Kılıç", "Tılsım"];
const intro: Record<string, string> = {
  "Büyük Arkana":
    "22 kartlık Büyük Arkana, hayatın dönüm noktalarını ve büyük derslerini anlatır. Bir açılımda çıktığında dikkatini en çok çekmesi gereken kartlardır.",
  Kupa: "Kupalar duyguları, ilişkileri, sezgiyi ve yaratıcılığı anlatır.",
  Değnek: "Değnekler tutkuyu, girişimi, enerjiyi ve yeni projeleri anlatır.",
  Kılıç: "Kılıçlar zihni, iletişimi, kararları ve gerçeklerle yüzleşmeyi anlatır.",
  Tılsım: "Tılsımlar işi, emeği, parayla ilişkiyi, bedeni ve güvenliği anlatır.",
};

export default function TarotCardsPage() {
  return (
    <main id="icerik" className="mx-auto w-full max-w-6xl px-5 py-8 md:px-8 md:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "78 Tarot Kartı",
          itemListElement: tarotCards.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(cardPath(c)),
            name: c.name,
          })),
        }}
      />
      <Breadcrumbs items={[{ name: "Tarot Kartları", href: "/tarot/kartlar" }]} />
      <h1 className="font-display text-3xl font-bold text-gold-400 md:text-4xl">
        78 Tarot Kartı Anlamı
      </h1>
      <p className="mt-4 max-w-3xl text-xl leading-relaxed text-sand-200">
        Rider-Waite destesinin 78 kartı iki bölümden oluşur: 22 Büyük Arkana ve dört takımda 56 Küçük Arkana. Bir kartın
        üzerine dokun; genel anlamını, aşk ve kariyerdeki yorumunu ve anahtar kelimelerini oku. Kartları kendin çekmek
        istersen <Link href="/tarot" className="underline underline-offset-4">tarot açılımlarına</Link> göz at.
      </p>

      {groups.map((g, gi) => {
        const cards = tarotCards.filter((c) => c.suit === g);
        return (
          <section
            key={g}
            className={`mt-12 ${gi > 0 ? "[contain-intrinsic-size:auto_1500px] [content-visibility:auto]" : ""}`}
            aria-labelledby={`g-${gi}`}
          >
            <h2 id={`g-${gi}`} className="font-display text-2xl tracking-[0.06em] text-gold-400">
              {g === "Büyük Arkana" ? g : `${g} Takımı`} ({cards.length} kart)
            </h2>
            <p className="mt-2 max-w-3xl text-lg text-sand-300">{intro[g]}</p>
            <ul className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 md:gap-4">
              {cards.map((c, i) => (
                <li key={c.slug}>
                  <Link href={cardPath(c)} prefetch={false} className="block">
                    <CardFace
                      card={c}
                      priority={gi === 0 && i < 6}
                      high={gi === 0 && i < 2}
                    />
                    <span className="mt-2 block min-h-11 text-center text-base leading-tight text-sand-200">
                      {c.detail?.roman && <span className="block text-sm text-sand-300">{c.detail.roman}</span>}
                      {c.name}
                    </span>
                    {c.arcana === "major" && (
                      <span className="block text-center text-sm leading-tight text-sand-300">
                        {c.keywords.slice(0, 3).join(" · ").toLowerCase()}
                      </span>
                    )}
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
