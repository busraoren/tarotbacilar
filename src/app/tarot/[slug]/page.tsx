import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSpread, spreads } from "@/lib/spreads";
import { spreadContent } from "@/data/spread-content";
import { tarotCards } from "@/data";
import SpreadTable from "@/components/SpreadTable";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return spreads.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const spread = getSpread(slug);
  const content = spreadContent[slug];
  if (!spread || !content) return {};
  return buildMetadata({
    title: content.seoTitle,
    description: content.seoDescription,
    path: `/tarot/${slug}`,
  });
}

// Masa için sade kart listesi: yalnızca istemciye gereken alanlar
const tableCards = tarotCards.map((c, i) => ({
  id: i + 1,
  name: c.name,
  keywords: c.keywords,
  imageUrl: c.imageUrl,
}));

export default async function SpreadPage({ params }: Props) {
  const { slug } = await params;
  const spread = getSpread(slug);
  const content = spreadContent[slug];
  if (!spread || !content) notFound();

  const others = spreads.filter((s) => s.slug !== slug).slice(0, 6);

  return (
    <main id="icerik" className="mx-auto w-full max-w-5xl px-5 py-8 md:px-8 md:py-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <Breadcrumbs
        items={[
          { name: "Tarot Açılımları", href: "/tarot" },
          { name: spread.name, href: `/tarot/${slug}` },
        ]}
      />
      <h1 className="text-center font-display text-3xl font-bold text-gold-400 md:text-5xl">
        {spread.name}
      </h1>
      <p className="mx-auto mt-3 mb-8 max-w-xl text-center text-xl text-sand-200">
        {spread.description}
      </p>

      <SpreadTable spread={spread} cards={tableCards} />

      <div className="mx-auto mt-16 max-w-3xl space-y-12 text-lg leading-relaxed text-sand-200">
        <section aria-labelledby="nedir">
          <h2 id="nedir" className="font-display text-2xl tracking-[0.04em] text-gold-400">
            {spread.name} Nedir?
          </h2>
          <div className="mt-3 space-y-4">
            {content.whatIs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="nerede">
          <h2 id="nerede" className="font-display text-2xl tracking-[0.04em] text-gold-400">
            Hangi Sorularda Kullanılır?
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            {content.whenToUse.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pozisyon">
          <h2 id="pozisyon" className="font-display text-2xl tracking-[0.04em] text-gold-400">
            Pozisyonların Anlamı
          </h2>
          <ol className="mt-3 space-y-3">
            {spread.positions.map((pos, i) => (
              <li key={pos.label + i}>
                <h3 className="text-xl font-semibold text-gold-500">
                  {i + 1}. {pos.label}
                </h3>
                <p>{content.positionNotes[i]}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="oku">
          <h2 id="oku" className="font-display text-2xl tracking-[0.04em] text-gold-400">
            Nasıl Okunur?
          </h2>
          <div className="mt-3 space-y-4">
            {content.howToRead.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section aria-labelledby="sss">
          <h2 id="sss" className="font-display text-2xl tracking-[0.04em] text-gold-400">
            Sık Sorulan Sorular
          </h2>
          <dl className="mt-3 space-y-5">
            {content.faq.map((f) => (
              <div key={f.q}>
                <dt className="text-xl font-semibold text-gold-500">{f.q}</dt>
                <dd className="mt-1">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="diger">
          <h2 id="diger" className="font-display text-2xl tracking-[0.04em] text-gold-400">
            Diğer Açılımlar
          </h2>
          <ul className="mt-3 flex flex-wrap gap-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/tarot/${s.slug}`}
                  className="inline-flex min-h-11 items-center border border-gold-800 px-4 py-2 text-lg hover:border-gold-400"
                >
                  {s.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/tarot" className="inline-flex min-h-11 items-center px-2 py-2 text-lg underline underline-offset-4">
                Tüm açılımlar
              </Link>
            </li>
          </ul>
          <p className="mt-4">
            Çıkan kartların anlamlarını <Link href="/tarot/kartlar" className="underline underline-offset-4">78 tarot kartı rehberinde</Link> bulabilirsin.
          </p>
        </section>
      </div>
    </main>
  );
}
