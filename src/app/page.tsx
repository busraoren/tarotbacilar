import Link from "next/link";

const sideLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/tarot", label: "Tarot Açılımları" },
  { href: "/ask-acilimi", label: "Aşk Açılımı" },
  { href: "/melek", label: "Melek Açılımı" },
  { href: "/katina", label: "Katina Açılımı" },
  { href: "/tarot-nedir", label: "Tarot Nedir?" },
  { href: "/tarotun-hikayesi", label: "Tarotun Hikayesi" },
  { href: "/blog", label: "Blog" },
];

const popularSpreads = [
  { title: "Aşk Açılımı", text: "İlişkinde seni neler bekliyor?" },
  { title: "Kariyer Açılımı", text: "İş hayatında hangi fırsatlar var?" },
  { title: "Kendini Tanı", text: "Ruhsal yolculuğuna başla." },
  { title: "Genel Tarot Açılımı", text: "Tüm sorularına kapsamlı yanıt." },
  { title: "Melek Kartı Açılımı", text: "Koruyucu mesajını al." },
];

const panel =
  "rounded-lg border border-bronze-400/50 bg-parchment-50/80 shadow-sm";

export default function HomePage() {
  return (
    <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-8 lg:grid-cols-[220px_1fr] xl:grid-cols-[220px_1fr_320px]">
      {/* SOL MENÜ */}
      <aside className={`${panel} hidden h-fit p-3 lg:block`}>
        <ul className="space-y-1">
          {sideLinks.map((link, i) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`block rounded-md px-4 py-2.5 text-lg transition-colors hover:bg-parchment-200 ${
                  i === 0 ? "bg-parchment-200 text-bronze-700" : "text-ink"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* ORTA ALAN */}
      <main className="space-y-6">
        <section
          className={`${panel} flex min-h-[340px] flex-col justify-center bg-gradient-to-br from-parchment-100 to-parchment-300 p-10`}
        >
          <p className="text-sm uppercase tracking-[0.3em] text-sepia">
            Tarotun ışığında
          </p>
          <h1 className="mt-3 text-5xl font-semibold leading-tight text-ink sm:text-6xl">
            Kendini Keşfet,
            <br />
            Yolunu Aydınlat
          </h1>
          <p className="mt-4 max-w-md text-xl text-sepia">
            Tarot, melek ve katina kartlarıyla hayatına ışık tut.
          </p>
          <Link
            href="/tarot"
            className="mt-8 w-fit rounded-full bg-bronze-600 px-8 py-3 text-lg text-parchment-50 transition-colors hover:bg-bronze-700"
          >
            Tarot Açılımı Seç →
          </Link>
        </section>

        <section>
          <h2 className="mb-4 text-center text-lg uppercase tracking-[0.25em] text-bronze-700">
            Popüler Açılımlar
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            {popularSpreads.map((item) => (
              <div key={item.title} className={`${panel} p-4 text-center`}>
                <div className="mb-3 h-24 rounded-md bg-parchment-200" />
                <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-base text-sepia">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* SAĞ KUTULAR */}
      <aside className="space-y-6 xl:block">
        <section className={`${panel} p-5`}>
          <h2 className="text-lg text-bronze-700">Günün Kartı</h2>
          <p className="mt-2 text-3xl font-semibold text-ink">Güneş</p>
          <p className="mt-1 text-base text-sepia">
            Başarı · Neşe · Yeni Başlangıçlar
          </p>
        </section>

        <section className={`${panel} p-5`}>
          <h2 className="text-lg text-bronze-700">Melek Kartı Mesajı</h2>
          <p className="mt-2 text-3xl font-semibold text-ink">Mikail</p>
          <p className="mt-1 text-base text-sepia">Koruma · Cesaret · Güç</p>
        </section>

        <section className={`${panel} p-5`}>
          <h2 className="text-lg text-bronze-700">Tarot Kartları ve Anlamları</h2>
          <ul className="mt-3 space-y-2 text-lg text-ink">
            <li>Büyük Arkana</li>
            <li>Küçük Arkana</li>
            <li>Tüm Kartlar</li>
          </ul>
        </section>
      </aside>
    </div>
  );
}