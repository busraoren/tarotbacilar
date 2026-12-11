import Link from "next/link";
import type { Card, CardDetail } from "@/data";

const TYPE_STYLE: Record<string, string> = {
  söylence: "border-[#d98a7a] text-[#f0b3a6]",
  "batıl inanç": "border-[#c9a0e0] text-[#dcc0ee]",
  tartışma: "border-gold-500 text-gold-300",
};

type Section = { id: string; title: string; body: React.ReactNode };

function Para({ text }: { text: string }) {
  return <p className="text-lg leading-relaxed text-sand-200">{text}</p>;
}

/** Sayfa içi bağlantı kapalı bir bölüme işaret ediyorsa onu açar. JS yoksa içerik zaten DOM'da görünür/okunur. */
const OPEN_ON_HASH = `(function(){function o(){var h=location.hash.slice(1);if(!h)return;var e=document.getElementById(h);if(e&&e.tagName==="DETAILS"){e.open=true;e.scrollIntoView();}}addEventListener("hashchange",o);o();})();`;

export default function CardDetailBody({ card, detail }: { card: Card; detail: CardDetail }) {
  const sections: Section[] = [
    { id: "genel-anlam", title: "Genel Anlam", body: <Para text={card.meaningGeneral} /> },
    { id: "ask", title: "Aşk ve İlişkilerde", body: <Para text={card.meaningLove} /> },
    { id: "kariyer", title: "Kariyerde", body: <Para text={card.meaningCareer} /> },
    { id: "kokeni", title: "Kökeni ve Tarihçe", body: <Para text={detail.origin} /> },
    ...(detail.waite
      ? [
          {
            id: "waite",
            title: "Waite’in Kehanet Anlamları",
            body: (
              <div className="grid gap-3">
                <p className="text-lg leading-relaxed text-sand-200">
                  <strong className="font-display text-gold-400">Düz: </strong>
                  {detail.waite.upright}
                </p>
                <p className="text-lg leading-relaxed text-sand-200">
                  <strong className="font-display text-gold-400">Ters: </strong>
                  {detail.waite.reversed}
                </p>
                <p className="text-base text-sand-300">
                  Sitedeki yorumlar düz (ters olmayan) okumaya göredir; ters anlamlar tarihsel bilgi olarak verilmiştir.
                </p>
              </div>
            ),
          },
        ]
      : []),
    {
      id: "semboller",
      title: "Kartın Sembolleri",
      body: (
        <dl className="grid gap-4">
          {detail.symbolism.map((s) => (
            <div key={s.symbol} className="border-l-2 border-gold-700 pl-4">
              <dt className="font-display text-lg text-gold-400">{s.symbol}</dt>
              <dd className="mt-1 text-lg leading-relaxed text-sand-200">{s.meaning}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    ...(detail.mythology ? [{ id: "mitoloji", title: "Mitoloji", body: <Para text={detail.mythology} /> }] : []),
    ...(detail.esoteric ? [{ id: "ezoterik", title: "Ezoterik Eşleştirmeler", body: <Para text={detail.esoteric} /> }] : []),
    ...(detail.inReading ? [{ id: "okumada", title: "Okumada Nasıl Yorumlanır", body: <Para text={detail.inReading} /> }] : []),
    ...(detail.pairings
      ? [{
      id: "eslesmeler",
      title: "Kartın Eşleşmeleri",
      body: (
        <ul className="grid list-disc gap-3 pl-6 marker:text-gold-500">
          {(detail.pairings ?? []).map((p) => (
            <li key={p} className="text-lg leading-relaxed text-sand-200">
              {p}
            </li>
          ))}
        </ul>
      ),
    }]
      : []),
    {
      id: "soylenceler",
      title: "Söylenceler ve Gerçekler",
      body: (
        <ul className="grid gap-5">
          {detail.legends.map((l) => (
            <li key={l.claim} className="border border-gold-800 bg-night-800 p-4">
              <span
                className={`inline-block border px-2 py-0.5 text-sm font-semibold uppercase tracking-wider ${TYPE_STYLE[l.type] ?? TYPE_STYLE["tartışma"]}`}
              >
                {l.type}
              </span>
              <h3 className="mt-2 font-display text-lg leading-snug text-gold-400">{l.claim}</h3>
              <p className="mt-2 text-lg leading-relaxed text-sand-200">{l.reality}</p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: "sss",
      title: "Sık Sorulan Sorular",
      body: (
        <div className="grid gap-5">
          {detail.faq.map((f) => (
            <div key={f.q}>
              <h3 className="font-display text-lg text-gold-400">{f.q}</h3>
              <p className="mt-1 text-lg leading-relaxed text-sand-200">{f.a}</p>
            </div>
          ))}
        </div>
      ),
    },
    ...(detail.sources.length > 0
      ? [
    {
      id: "kaynaklar",
      title: "Kaynaklar",
      body: (
        <ul className="grid list-disc gap-2 pl-6 marker:text-gold-500">
          {detail.sources.map((s) => (
            <li key={s} className="text-lg text-sand-200">
              {s}
            </li>
          ))}
        </ul>
      ),
    },

        ]
      : []),
  ];

  return (
    <>
      <nav aria-label="İçindekiler" className="mt-10 border border-gold-800 bg-night-800 p-5">
        <h2 className="font-display text-lg tracking-[0.08em] text-gold-400">İçindekiler</h2>
        <ol className="mt-3 grid gap-x-6 sm:grid-cols-2">
          {sections.map((s, i) => (
            <li key={s.id}>
              <Link
                href={`#${s.id}`}
                className="inline-flex min-h-11 items-center text-lg text-sand-200 underline-offset-4 hover:underline"
              >
                {i + 1}. {s.title}
              </Link>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-8 grid gap-3">
        {sections.map((s, i) => (
          <details
            key={s.id}
            id={s.id}
            open={i === 0}
            className="group scroll-mt-20 border border-gold-800 bg-gradient-to-b from-[#2a170b] to-night-800"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-3 [&::-webkit-details-marker]:hidden">
              <h2 className="font-display text-xl tracking-[0.06em] text-gold-400">{s.title}</h2>
              <span aria-hidden="true" className="text-2xl text-gold-500 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="px-5 pb-5">{s.body}</div>
          </details>
        ))}
      </div>
      <script dangerouslySetInnerHTML={{ __html: OPEN_ON_HASH }} />
    </>
  );
}
