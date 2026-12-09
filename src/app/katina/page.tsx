import Link from "next/link";
import type { Metadata } from "next";
import { cardPath, katinaCards } from "@/data";
import { getSpread } from "@/lib/spreads";
import SpreadTable from "@/components/SpreadTable";
import Breadcrumbs from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Katina Falı Bak: Ücretsiz Online İskambil Falı",
  description:
    "Ücretsiz online katina falı: 52 kartlık iskambil destesinden üç kart çek, kupa, maça, karo ve sinek kartlarının anlamlarını oku. Üyelik yok.",
  path: "/katina",
});

export default function KatinaPage() {
  const spread = getSpread("uc-kart")!;
  const tableCards = katinaCards.map((c, i) => ({
    id: i + 1,
    name: c.name,
    keywords: c.keywords,
    imageUrl: c.imageUrl,
  }));
  const suits = ["Kupa", "Maça", "Karo", "Sinek"];
  return (
    <main id="icerik" className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 md:py-12">
      <Breadcrumbs items={[{ name: "Katina Falı", href: "/katina" }]} />
      <h1 className="text-center font-display text-3xl font-bold text-gold-400 md:text-4xl">
        Katina Falı
      </h1>
      <p className="mx-auto mt-3 mb-8 max-w-2xl text-center text-xl leading-relaxed text-sand-200">
        Katina, 52 kartlık iskambil destesiyle bakılan geleneksel bir Türk falıdır. Niyetini tut, üç kart çek ve kupa, maça,
        karo, sinek kartlarının anlamlarını oku. Eğlence amaçlıdır.
      </p>
      <SpreadTable spread={spread} cards={tableCards} />

      {suits.map((s) => (
        <section key={s} className="mt-12" aria-labelledby={`k-${s}`}>
          <h2 id={`k-${s}`} className="font-display text-2xl tracking-[0.06em] text-gold-400">
            {s} Kartları
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {katinaCards
              .filter((c) => c.suit === s)
              .map((c) => (
                <li key={c.slug}>
                  <Link
                    href={cardPath(c)}
                    className="inline-flex min-h-11 items-center border border-gold-800 bg-night-800 px-4 py-2 text-lg text-sand-200 hover:border-gold-400"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
