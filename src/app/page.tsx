import Link from "next/link";
import type { Metadata } from "next";
import Art from "@/components/egypt/Art";
import JsonLd from "@/components/JsonLd";
import AiNote from "@/components/AiNote";
import {
  ANGEL_CARD,
  ANKH,
  CANDLE,
  CUP,
  HERO_SCENE,
  HERO_SCENE_MOBILE,
  KATINA_CARD,
  PORTRAIT_AYSEL,
  PORTRAIT_FERIDE,
  PORTRAIT_FRANCESCO,
  SUN_CARD,
} from "@/components/egypt/artwork";
import { buildMetadata } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Ücretsiz Online Tarot Falı, Melek Kartları ve Katina Falı",
  description:
    "Ücretsiz online tarot falı aç: kartlarını kendin seç, anlamlarını hemen oku. Tarot, melek kartları ve katina falı. Üyelik yok.",
  path: "/",
});

const eyebrow = "font-display text-sm tracking-[0.3em] text-sand-300";
const sectionTitle =
  "font-display text-[26px] tracking-[0.1em] text-gold-400 text-center md:text-3xl md:tracking-[0.14em]";
const goldBtn =
  "flex items-center justify-center bg-gradient-to-b from-gold-300 to-gold-700 font-display text-base font-bold tracking-[0.14em] text-parchment-50 border border-gold-300 shadow-[0_0_22px_rgba(240,170,70,0.45)] transition hover:text-parchment-50 hover:brightness-110";
const ghostBtn =
  "flex items-center justify-center border border-gold-700 font-display text-sm tracking-[0.12em] text-gold-400 transition hover:border-gold-400 md:bg-night-800/80";
const plaque =
  "border-2 border-gold-800 bg-gradient-to-b from-[#2e1a0c] to-night-800 shadow-[inset_0_0_0_5px_#1a0f07,inset_0_0_0_6px_#6a4010]";

const steps = [
  { n: "1", title: "AÇILIMINI SEÇ", text: "Tek kart, üç kart, Kelt Haçı gibi 15 açılımdan birini seç." },
  { n: "2", title: "KARTLARI KARIŞTIR", text: "Deste masaya yayılır. Seni çağıran kartlara dokun, sen seç." },
  { n: "3", title: "ANLAMI OKU", text: "Kartları çevir, her kartın anlamı hemen ekranda. Ücretsiz." },
  { n: "4", title: "YORUMCUYA SOR", text: "İstersen Aysel, Feride ya da Francesco kartlarını sesli yorumlasın." },
];

const topics = [
  { href: "/tarot#ask", label: "AŞK", primary: true },
  { href: "/tarot#kariyer", label: "KARİYER", primary: false },
  { href: "/tarot#genel", label: "GENEL", primary: false },
];

const featured = [
  { slug: "tek-kart", name: "TEK KART", desc: "Günün mesajı · 1 kart", n: 1 },
  { slug: "uc-kart", name: "ÜÇ KART", desc: "Geçmiş, şimdi, gelecek", n: 3 },
  { slug: "bes-kart", name: "BEŞ KART", desc: "Detaylı bir soru için", n: 3 },
  { slug: "yedi-kart", name: "YEDİ KART", desc: "Haftanın akışı", n: 3 },
  { slug: "kelt-haci", name: "KELT HAÇI", desc: "Klasik, 10 kart", n: 3 },
  { slug: "at-nali", name: "AT NALI", desc: "Süreç yorumu · 7 kart", n: 3 },
];

const decks = [
  {
    title: "TAROT",
    href: "/tarot",
    text: "78 kart, 15 farklı açılım. Aşk, kariyer ve genel yorum.",
    art: `<use href="#back"/>`,
  },
  {
    title: "MELEK KARTLARI",
    href: "/melek",
    text: "Günün melek mesajı. Tek kartla sakin bir başlangıç.",
    art: ANGEL_CARD,
  },
  {
    title: "KATİNA",
    href: "/katina",
    text: "İskambil kartlarıyla geleneksel Türk falı.",
    art: KATINA_CARD,
  },
];

const readers = [
  {
    name: "AYSEL",
    meta: "50 yaş · kahve falı, örgü",
    portrait: PORTRAIT_AYSEL,
    short: "Gel kızım otur, çayını koy, bakalım.",
    quote:
      "Gel kızım otur, çayını koy. Bak şu karta, bir haber geliyor, ama önce örgümü bitireyim.",
  },
  {
    name: "FERİDE",
    meta: "35 yaş · filtresiz, dobra",
    portrait: PORTRAIT_FERIDE,
    short: "Tatlı dil bilmem, kartlar ne diyorsa o.",
    quote:
      "Bak canım, ben tatlı dil bilmem ama kartlar yalan söylemez. Bu adam gidici duruyor. Üzülme, sen daha iyisini hak ediyorsun.",
  },
  {
    name: "FRANCESCO",
    meta: "İtalyan · neşeli, pozitif",
    portrait: PORTRAIT_FRANCESCO,
    short: "Ciao bella! Çok güzel kart, tamam mı?",
    quote:
      "Ciao bella! Bu kart çok güzel, çok güzel! Sen aşk var, ben görüyorum, tamam mı?",
  },
];

const why = [
  { t: "Ücretsiz.", d: "Üyelik ya da kart bilgisi istemiyoruz." },
  { t: "Kartı sen seçersin.", d: "Deste her seferinde güvenli şekilde karışır." },
  { t: "Anlamlar hemen açılır.", d: "Kartların hikayesini ve gerçek anlamlarını ayrıntılı olarak inceleyebilirsin." },
];

const grain = `<rect width="100%" height="100%" filter="url(#grain)"/>`;

export default function HomePage() {
  return (
    <main id="icerik" className="w-full overflow-hidden bg-night-950">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE.name,
            url: SITE.url,
            inLanguage: "tr",
            description: SITE.description,
          },
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE.name,
            url: SITE.url,
            logo: absoluteUrl("/icon.svg"),
            email: SITE.email,
          },
        ]}
      />

      {/* KAHRAMAN */}
      <section className="relative flex h-[600px] flex-col justify-end md:h-[820px]">
        <Art
          html={HERO_SCENE_MOBILE}
          viewBox="0 0 390 600"
          preserveAspectRatio="xMidYMin slice"
          className="absolute inset-0 h-full w-full md:hidden"
          aria-hidden="true"
        />
        <Art
          html={HERO_SCENE}
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 hidden h-full w-full md:block"
          aria-hidden="true"
        />
        <Art
          html={grain}
          className="pointer-events-none absolute inset-0 hidden h-full w-full mix-blend-overlay md:block"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex w-full max-w-[900px] flex-col gap-3 bg-gradient-to-b from-transparent via-night-950/80 to-night-950 px-5 pb-7 pt-16 md:items-center md:gap-3.5 md:bg-none md:px-8 md:pb-14 md:pt-0 md:text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-6 -bottom-10 top-4 hidden bg-[radial-gradient(closest-side,rgba(13,8,5,0.88)_0%,rgba(13,8,5,0.72)_50%,transparent_100%)] md:block"
          />
          <p className="relative self-start rounded-full border border-gold-700 bg-night-900 px-4 py-1.5 font-display text-sm tracking-[0.18em] text-gold-400 md:self-auto md:px-5 md:tracking-[0.3em]">
            ÜCRETSİZ · ÜYELİK YOK
          </p>
          <h1 className="relative font-display text-[31px] font-bold leading-[1.15] text-[#fbe6b0] [text-shadow:0_2px_0_#7a4210] md:text-[clamp(32px,5vw,62px)] md:leading-[1.1] md:[text-shadow:0_2px_0_#7a4210,0_0_36px_rgba(240,170,70,0.6)]">
            Online Tarot, Melek ve Katina Falı
          </h1>
          <p className="relative max-w-[560px] text-xl leading-snug text-[#fff1d0] [text-shadow:0_1px_3px_#000,0_2px_12px_#000] md:text-[22px]">
            Kartları sen seç, anlamını hemen oku. İstersen bir yorumcu kartlarını sana özel yorumlasın.
          </p>
          <div className="relative mt-1 flex flex-col gap-3 md:mt-1.5 md:flex-row md:gap-3.5">
            <Link href="#acilim" className={`${goldBtn} h-[54px] md:px-8`}>
              ŞİMDİ KART ÇEK
            </Link>
            <Link href="#nasil" className={`${ghostBtn} h-12 md:h-[54px] md:px-8`}>
              NASIL ÇALIŞIR?
            </Link>
          </div>
        </div>
      </section>

      {/* NASIL ÇALIŞIR */}
      <section
        id="nasil"
        className="border-t-[3px] border-gold-700 bg-gradient-to-b from-night-900 to-umber-800 px-5 py-9 md:px-8 md:py-[60px]"
      >
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 md:gap-7">
          <div className="text-center">
            <p className={eyebrow}>4 ADIMDA</p>
            <h2 className={`${sectionTitle} mt-1.5 md:mt-2`}>NASIL ÇALIŞIR?</h2>
          </div>
          <ol className="grid gap-3.5 md:grid-cols-4 md:gap-5">
            {steps.map((s) => (
              <li
                key={s.n}
                className="flex items-start gap-3.5 border border-gold-800 bg-gradient-to-b from-umber-800 to-night-800 p-4 md:flex-col md:gap-2.5 md:p-6"
              >
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-gradient-to-b from-gold-300 to-gold-700 font-display text-xl font-bold text-parchment-50 md:h-12 md:w-12 md:text-[22px]">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-display text-base tracking-[0.08em] text-gold-400">{s.title}</h3>
                  <p className="mt-1 text-lg leading-snug text-sand-200 md:text-xl">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* KONU SEÇİMİ */}
      <section
        aria-labelledby="konu"
        className="border-y-2 border-gold-700 bg-[#1d1109] px-5 py-7 md:py-8"
      >
        <h2
          id="konu"
          className="mb-3 text-center font-display text-base tracking-[0.14em] text-gold-400"
        >
          NE HAKKINDA SORMAK İSTİYORSUN?
        </h2>
        <ul className="mx-auto grid max-w-[560px] grid-cols-3 gap-2.5">
          {topics.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className={
                  t.primary
                    ? `${goldBtn} h-14 text-sm tracking-[0.1em]`
                    : `${ghostBtn} h-14 text-sm tracking-[0.1em]`
                }
              >
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* FAL MASASI: yalnızca masaüstünde, süs */}
      <section
        aria-hidden="true"
        className="relative hidden border-t-[3px] border-gold-700 bg-gradient-to-b from-umber-800 to-night-900 px-8 pb-24 pt-14 md:block"
      >
        <div className="relative mx-auto flex max-w-[1180px] flex-col items-center">
          <div className="relative flex w-full justify-center">
            <Art
              html={CANDLE}
              width="70"
              height="170"
              viewBox="0 0 40 100"
              className="absolute left-[2%] top-10"
            />
            <Art
              html={CANDLE}
              width="70"
              height="170"
              viewBox="0 0 40 100"
              className="absolute right-[2%] top-10"
            />
            <div
              className="relative flex h-[440px] w-full max-w-[980px] items-center justify-center rounded-md border-4 border-umber-600 shadow-[0_40px_60px_#000c,inset_0_0_80px_#000a] [transform-origin:50%_100%] [transform:perspective(1100px)_rotateX(16deg)]"
              style={{
                background:
                  "repeating-linear-gradient(90deg,#5a3418 0 120px,#4a2a12 120px 124px,#63391b 124px 250px,#3a2010 250px 254px)",
              }}
            >
              <div className="relative flex h-[84%] w-[82%] items-center justify-center border-[3px] border-[#d9a441] bg-[radial-gradient(ellipse_at_50%_40%,#8a2a1a,#4a1008_80%)] shadow-[inset_0_0_70px_#000b] outline outline-1 outline-offset-[5px] outline-[#6a4010]">
                <Art
                  html={`<rect width="100%" height="22" fill="url(#hier)" opacity=".55"/>`}
                  width="100%"
                  height="22"
                  className="absolute left-0 top-1.5"
                />
                <Art
                  html={`<rect width="100%" height="22" fill="url(#hier)" opacity=".55"/>`}
                  width="100%"
                  height="22"
                  className="absolute bottom-1.5 left-0"
                />
                <Art
                  html={`<use href="#back" y="6"/><use href="#back" y="3" x="2"/><use href="#back"/>`}
                  width="86"
                  height="146"
                  viewBox="0 0 100 170"
                  className="absolute left-[5%] top-[34%] -rotate-8 drop-shadow-[0_8px_10px_#000]"
                />
                <div className="flex -translate-y-1.5 items-center gap-6">
                  <Art
                    html={`<use href="#back"/>`}
                    width="118"
                    height="200"
                    viewBox="0 0 100 170"
                    className="-rotate-5 drop-shadow-[0_12px_14px_#000]"
                  />
                  <Art
                    html={SUN_CARD}
                    width="130"
                    height="220"
                    viewBox="0 0 100 170"
                    className="-translate-y-3 rotate-2 drop-shadow-[0_14px_18px_#000] drop-shadow-[0_0_14px_#f0b45a99]"
                  />
                  <Art
                    html={`<use href="#back"/>`}
                    width="118"
                    height="200"
                    viewBox="0 0 100 170"
                    className="rotate-6 drop-shadow-[0_12px_14px_#000]"
                  />
                </div>
                <Art
                  html={CUP}
                  width="92"
                  height="70"
                  viewBox="0 0 92 70"
                  className="absolute bottom-[12%] right-[4%]"
                />
                <Art
                  html={ANKH}
                  width="30"
                  height="52"
                  viewBox="0 0 30 52"
                  className="absolute bottom-[10%] left-[30%] drop-shadow-[0_3px_4px_#000]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AÇILIM SEÇ */}
      <section id="acilim" className="bg-night-900 px-5 py-9 md:px-8 md:py-16">
        <div className="mx-auto max-w-[1180px]">
          <h2 className={sectionTitle}>AÇILIM SEÇ</h2>
          <p className="mb-5 mt-1.5 text-center text-lg italic text-sand-300 md:mb-7">
            Kaç kart çekeceğini sen belirle.
          </p>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {featured.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/tarot/${p.slug}`}
                  className="flex h-full min-h-[132px] flex-col justify-between border border-gold-800 bg-gradient-to-b from-[#2e1a0c] to-night-800 p-3.5 shadow-[inset_0_0_0_3px_#1a0f07,inset_0_0_0_4px_#4a2a12] transition hover:border-gold-400 md:min-h-[150px] md:p-5"
                >
                  <span className="flex gap-[3px]" aria-hidden="true">
                    {Array.from({ length: p.n }).map((_, i) => (
                      <Art
                        key={i}
                        html={`<use href="#back"/>`}
                        viewBox="0 0 100 170"
                        className="h-9 w-[22px]"
                      />
                    ))}
                  </span>
                  <span>
                    <span className="block font-display text-[15px] leading-tight tracking-[0.06em] text-gold-400 md:text-lg">
                      {p.name}
                    </span>
                    <span className="mt-0.5 block text-base text-sand-300 md:text-lg">{p.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/tarot"
            className="mx-auto mt-4 flex h-12 max-w-[420px] items-center justify-center border border-gold-700 font-display text-sm tracking-[0.12em] text-gold-400 hover:border-gold-400"
          >
            TÜM AÇILIMLARI GÖR (15)
          </Link>
        </div>
      </section>

      {/* DESTELER */}
      <section className="bg-gradient-to-b from-night-900 to-[#1d1109] px-5 py-9 md:px-8 md:py-16">
        <ul className="mx-auto grid max-w-[1180px] gap-5 md:grid-cols-3 md:gap-6">
          {decks.map((d) => (
            <li key={d.title}>
              <Link
                href={d.href}
                className={`${plaque} flex h-full flex-col items-center gap-2.5 p-6 text-center md:p-7`}
              >
                <Art html={d.art} width="100" height="120" viewBox="0 0 100 170" aria-hidden="true" />
                <span className="font-display text-[22px] tracking-[0.14em] text-gold-400">{d.title}</span>
                <span className="text-lg leading-snug text-sand-300">{d.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* YORUMCULAR */}
      <section
        id="yorumcular"
        className="relative bg-[radial-gradient(ellipse_at_50%_0%,#4a2a12,#140a05_70%)] px-5 py-9 md:px-8 md:py-[72px]"
      >
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-6 md:gap-9">
          <div className="text-center">
            <p className={`${eyebrow} hidden md:block`}>MASANIN YORUMCULARI</p>
            <h2 className={`${sectionTitle} md:mt-2`}>YORUMCUNU SEÇ</h2>
            <p className="mx-auto mt-1.5 max-w-xl text-lg leading-snug text-sand-300 md:text-xl">
              Kartların anlamı herkese ücretsiz. Yorumcu yorumu için kısa bir reklam izlemen gerekir.
            </p>
          </div>

          <ul className="grid gap-4 md:grid-cols-3 md:gap-7">
            {readers.map((r) => (
              <li
                key={r.name}
                className="flex gap-3.5 border-2 border-gold-700 bg-gradient-to-b from-[#2e1a0c] to-[#170d06] p-4 md:flex-col md:items-center md:gap-2.5 md:p-[30px_24px] md:text-center md:shadow-[inset_0_0_0_5px_#170d06,inset_0_0_0_6px_#6a4010,0_20px_40px_#000a]"
              >
                <Art
                  html={r.portrait}
                  viewBox="0 0 210 250"
                  role="img"
                  aria-label={`${r.name} portresi`}
                  className="h-[110px] w-[92px] flex-none md:h-[250px] md:w-[210px]"
                />
                <div className="min-w-0 md:flex md:flex-col md:items-center md:gap-2.5">
                  <h3 className="font-display text-xl tracking-[0.1em] text-gold-400 md:text-[26px] md:tracking-[0.12em]">
                    {r.name}
                  </h3>
                  <p className="text-base text-sand-300 md:font-display md:text-sm md:uppercase md:tracking-[0.12em]">
                    {r.meta}
                  </p>
                  <blockquote className="mt-1.5 text-lg italic leading-snug md:hidden">“{r.short}”</blockquote>
                  <blockquote className="mt-1 hidden border border-gold-800 bg-papyrus-200 p-[16px_20px] text-xl italic leading-snug text-papyrus-ink shadow-[0_6px_14px_#0008] md:block">
                    “{r.quote}”
                  </blockquote>
                  <Link
                    href="/tarot"
                    className="mt-2 hidden min-h-11 items-center border border-gold-700 px-5 font-display text-sm tracking-[0.14em] transition hover:border-gold-400 md:inline-flex"
                  >
                    MASASINA OTUR
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <AiNote className="text-center" />
        </div>
      </section>

      {/* KART ANLAMI: yalnızca masaüstünde */}
      <section
        id="anlam"
        className="hidden bg-gradient-to-b from-night-900 to-umber-800 px-8 py-[70px] md:block"
      >
        <div
          className="mx-auto flex max-w-[1000px] flex-wrap items-center gap-9 bg-gradient-to-b from-papyrus-100 to-papyrus-300 p-[40px_44px] text-papyrus-ink shadow-[0_20px_50px_#000]"
          style={{
            clipPath:
              "polygon(0 3%,3% 0,12% 2%,24% 0,40% 2%,58% 0,74% 2%,88% 0,100% 2%,99% 20%,100% 38%,98% 60%,100% 80%,99% 100%,84% 98%,66% 100%,48% 98%,30% 100%,14% 98%,0 100%,1% 76%,0 52%,2% 30%)",
          }}
        >
          <Art
            html={SUN_CARD}
            width="170"
            height="289"
            viewBox="0 0 100 170"
            className="flex-none drop-shadow-[0_10px_12px_#0007]"
            role="img"
            aria-label="Güneş kartı"
          />
          <div className="min-w-0 flex-[1_1_320px]">
            <p className="text-base tracking-[0.1em] text-[#5a3410]">Tarot › Büyük Arkana › XIX</p>
            <h2 className="mb-2 mt-1.5 font-display text-4xl tracking-[0.08em] text-umber-600">Güneş</h2>
            <ul className="mb-3 flex flex-wrap gap-2">
              {["neşe", "başarı", "canlılık"].map((t) => (
                <li key={t} className="border border-[#8a5a1c] px-3 py-0.5 text-base">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mb-3.5 text-[21px] leading-[1.45]">
              Güneş, bulutların dağıldığı ve işlerin yoluna girdiği zamanı anlatır. Açık ve sıcak bir dönemin işareti olarak
              okunur.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/tarot/kartlar/gunes#genel"
                className="inline-flex min-h-11 items-center bg-umber-600 px-5 font-display text-sm tracking-[0.12em] text-gold-400 hover:text-gold-300"
              >
                GENEL
              </Link>
              <Link
                href="/tarot/kartlar/gunes#ask"
                className="inline-flex min-h-11 items-center border border-umber-600 px-5 font-display text-sm tracking-[0.12em] text-umber-600 hover:text-umber-600"
              >
                AŞK
              </Link>
              <Link
                href="/tarot/kartlar/gunes#kariyer"
                className="inline-flex min-h-11 items-center border border-umber-600 px-5 font-display text-sm tracking-[0.12em] text-umber-600 hover:text-umber-600"
              >
                KARİYER
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEDEN TAROTBACILAR */}
      <section
        aria-labelledby="neden"
        className="border-t-2 border-gold-700 bg-night-900 px-5 py-9 md:px-8 md:py-14"
      >
        <div className="mx-auto max-w-3xl">
          <h2 id="neden" className="mb-5 text-center font-display text-2xl tracking-[0.1em] text-gold-400">
            NEDEN TAROTBACILAR?
          </h2>
          <ul className="space-y-3">
            {why.map((w) => (
              <li key={w.t} className="flex items-start gap-3 text-[19px] leading-snug">
                <Art
                  html={`<circle cx="11" cy="11" r="10" fill="none" stroke="#e8b85a" stroke-width="1.5"/><path d="M6 11l4 4 7-8" stroke="#e8b85a" stroke-width="2" fill="none"/>`}
                  viewBox="0 0 22 22"
                  className="mt-[3px] h-[22px] w-[22px] flex-none"
                  aria-hidden="true"
                />
                <span>
                  <b className="text-gold-400">{w.t}</b> {w.d}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
