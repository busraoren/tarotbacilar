import Link from "next/link";
import type { Metadata } from "next";
import type { Card, DeckType } from "@/data";
import { cardPath, deckPath, getNeighbors, getRelated } from "@/data";
import Breadcrumbs from "./Breadcrumbs";
import CardFace from "./CardFace";
import JsonLd from "./JsonLd";
import { buildMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

const DECK: Record<DeckType, { label: string; listName: string; listHref: string; h1: (n: string) => string; kind: string }> = {
  TAROT: {
    label: "Tarot",
    listName: "Tarot Kartları",
    listHref: "/tarot/kartlar",
    h1: (n) => `${n} Tarot Kartı Anlamı`,
    kind: "tarot kartı",
  },
  ANGEL: {
    label: "Melek",
    listName: "Melek Kartları",
    listHref: "/melek",
    h1: (n) => `${n} Melek Kartı Mesajı`,
    kind: "melek kartı",
  },
  KATINA: {
    label: "Katina",
    listName: "Katina Falı",
    listHref: "/katina",
    h1: (n) => `${n} Katina Falı Anlamı`,
    kind: "katina kartı",
  },
};

export function cardMetadata(card: Card): Metadata {
  const d = DECK[card.deck];
  const kw = card.keywords.slice(0, 3).join(", ");
  return buildMetadata({
    title:
      card.deck === "TAROT"
        ? `${card.name} Tarot Kartı Anlamı: Aşk ve Kariyer`
        : `${card.name} ${d.kind === "melek kartı" ? "Melek Kartı Mesajı" : "Katina Falı Anlamı"}`,
    description: `${card.name} ${d.kind} ne anlama gelir? Genel, aşk ve kariyer yorumu. Anahtar kelimeler: ${kw}.`,
    path: cardPath(card),
    image: card.imageUrl ?? undefined,
    imageAlt: `${card.name} ${d.kind}`,
    type: "article",
  });
}

const sections = [
  { id: "genel", title: "Genel Anlamı", pick: (c: Card) => c.meaningGeneral },
  { id: "ask", title: "Aşk ve İlişkilerde", pick: (c: Card) => c.meaningLove },
  { id: "kariyer", title: "Kariyerde", pick: (c: Card) => c.meaningCareer },
];

export default function CardPage({ card }: { card: Card }) {
  const d = DECK[card.deck];
  const { prev, next } = getNeighbors(card);
  const related = getRelated(card);
  const h1 = d.h1(card.name);
  const url = absoluteUrl(cardPath(card));

  return (
    <main id="icerik" className="mx-auto w-full max-w-4xl px-5 py-8 md:px-8 md:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: h1,
          description: card.meaningGeneral,
          inLanguage: "tr",
          datePublished: SITE.published,
          dateModified: SITE.published,
          mainEntityOfPage: url,
          image: card.imageUrl ? absoluteUrl(card.imageUrl) : absoluteUrl("/og-default.png"),
          author: { "@type": "Organization", name: SITE.name, url: SITE.url },
          publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
        }}
      />
      <Breadcrumbs
        items={[
          { name: d.listName, href: d.listHref },
          { name: card.name, href: cardPath(card) },
        ]}
      />

      <article className="grid gap-8 md:grid-cols-[260px_1fr] md:gap-10">
        <div className="mx-auto w-full max-w-[220px] md:max-w-none">
          <CardFace card={card} priority sizes="(min-width: 768px) 260px, 220px" />
        </div>

        <div>
          <p className="font-display text-sm tracking-[0.2em] text-sand-300">
            {card.suit?.toUpperCase()} · {d.label.toUpperCase()}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold leading-tight text-gold-400 md:text-4xl">
            {h1}
          </h1>
          <p className="mt-4 text-xl leading-relaxed text-sand-200">{card.meaningGeneral}</p>

          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Anahtar kelimeler">
            {card.keywords.map((k) => (
              <li key={k} className="border border-gold-800 px-3 py-1 text-base text-sand-200">
                {k}
              </li>
            ))}
          </ul>
        </div>
      </article>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="border border-gold-800 bg-gradient-to-b from-[#2a170b] to-night-800 p-5"
          >
            <h2 className="font-display text-lg tracking-[0.08em] text-gold-400">{s.title}</h2>
            <p className="mt-2 text-lg leading-relaxed text-sand-200">{s.pick(card)}</p>
          </section>
        ))}
      </div>

      <p className="mt-6 text-base text-sand-300">
        Kart anlamları düz (ters olmayan) okuma esas alınarak yazılmıştır, eğlence ve kişisel farkındalık amaçlıdır; kesin
        bir öngörü ya da profesyonel tavsiye yerine geçmez.
      </p>

      <nav aria-label="Önceki ve sonraki kart" className="mt-8 grid grid-cols-2 gap-3">
        {prev ? (
          <Link
            href={cardPath(prev)}
            className="flex min-h-14 flex-col justify-center border border-gold-700 px-4 py-2"
          >
            <span className="text-sm text-sand-300">← Önceki kart</span>
            <span className="text-lg text-gold-400">{prev.name}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={cardPath(next)}
            className="flex min-h-14 flex-col items-end justify-center border border-gold-700 px-4 py-2 text-right"
          >
            <span className="text-sm text-sand-300">Sonraki kart →</span>
            <span className="text-lg text-gold-400">{next.name}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {related.length > 0 && (
        <section className="mt-12" aria-labelledby="ilgili">
          <h2 id="ilgili" className="font-display text-xl tracking-[0.08em] text-gold-400">
            İlgili Kartlar
          </h2>
          <ul className="mt-4 flex flex-wrap gap-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={cardPath(r)}
                  className="inline-flex min-h-11 items-center border border-gold-800 px-4 py-2 text-lg text-sand-200 hover:border-gold-400"
                >
                  {r.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-10">
        <Link
          href={card.deck === "TAROT" ? "/tarot" : deckPath[card.deck].replace("/kartlar", "")}
          className="inline-flex min-h-11 items-center text-lg underline underline-offset-4"
        >
          {card.deck === "TAROT" ? "Bir açılım seç ve kartlarını çek" : `${d.listName} sayfasına dön`}
        </Link>
      </p>
    </main>
  );
}
