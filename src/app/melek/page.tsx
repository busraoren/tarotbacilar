import Link from "next/link";
import type { Metadata } from "next";
import { angelCards, cardPath } from "@/data";
import { getSpread } from "@/lib/spreads";
import SpreadTable from "@/components/SpreadTable";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Ücretsiz Melek Kartları Mesajı: Günün Melek Kartını Çek",
  description:
    "Ücretsiz melek kartı falı: bir kart çek, günün melek mesajını oku. 22 melek kartının genel, aşk ve kariyer mesajları. Üyelik yok.",
  path: "/melek",
});

export default function AngelPage() {
  const spread = getSpread("tek-kart")!;
  const tableCards = angelCards.map((c, i) => ({
    id: i + 1,
    name: c.name,
    keywords: c.keywords,
    imageUrl: c.imageUrl,
  }));
  return (
    <main id="icerik" className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 md:py-12">
      <Breadcrumbs items={[{ name: "Melek Kartları", href: "/melek" }]} />
      <h1 className="text-center font-display text-3xl font-bold text-gold-400 md:text-4xl">
        Melek Kartları Mesajı
      </h1>
      <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-xl leading-relaxed text-sand-200">
        Sakin bir nefes al, aklındaki niyeti düşün ve bir melek kartı çek. Kart bugün için bir mesaj, bir hatırlatma ya da
        bir teselli sunar. Anlamlar eğlence ve ilham amaçlıdır.
      </p>
      <SpreadTable spread={spread} cards={tableCards} />

      <section className="mt-14" aria-labelledby="tum-melek">
        <h2 id="tum-melek" className="font-display text-2xl tracking-[0.06em] text-gold-400">
          22 Melek Kartının Mesajı
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {angelCards.map((c) => (
            <li key={c.slug}>
              <Link
                href={cardPath(c)}
                className="block min-h-11 border border-gold-800 bg-night-800 px-4 py-3 hover:border-gold-400"
              >
                <span className="block font-display text-base tracking-[0.06em] text-gold-400">{c.name}</span>
                <span className="block text-base text-sand-300">{c.keywords.join(" · ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
