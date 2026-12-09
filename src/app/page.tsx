import Link from "next/link";
import Art from "@/components/egypt/Art";
import {
  ANGEL_CARD,
  ANKH,
  CANDLE,
  CUP,
  EYE,
  HERO_SCENE,
  KATINA_CARD,
  PORTRAIT_AYSEL,
  PORTRAIT_FERIDE,
  PORTRAIT_FRANCESCO,
  SUN_CARD,
} from "@/components/egypt/artwork";
import { spreads } from "@/lib/spreads";

const eyebrow = "font-display text-[13px] tracking-[0.35em] text-sand-400";
const sectionTitle =
  "font-display text-3xl tracking-[0.14em] text-gold-400 text-center";
const goldBtn =
  "bg-gradient-to-b from-gold-300 to-gold-700 font-display text-[15px] font-bold tracking-[0.14em] text-parchment-50 border border-gold-300 px-8 py-3.5 shadow-[0_0_24px_rgba(240,170,70,0.5)] transition hover:text-parchment-50 hover:brightness-110";
const ghostBtn =
  "border border-gold-700 bg-night-800/80 font-display text-[15px] tracking-[0.14em] text-gold-400 px-8 py-3.5 transition hover:border-gold-400";
/** Çift çizgili altın çerçeve (taslaktaki "oyma levha" hissi) */
const plaque =
  "border-2 border-gold-800 bg-gradient-to-b from-[#2e1a0c] to-night-800 shadow-[inset_0_0_0_5px_#1a0f07,inset_0_0_0_6px_#6a4010]";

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
    meta: "50 YAŞ · KAHVE FALI · ÖRGÜ",
    portrait: PORTRAIT_AYSEL,
    quote:
      "Gel kızım otur, çayını koy. Bak şu karta, bir haber geliyor, ama önce örgümü bitireyim.",
  },
  {
    name: "FERİDE",
    meta: "35 YAŞ · FİLTRESİZ · KISIK SES",
    portrait: PORTRAIT_FERIDE,
    quote:
      "Bak canım, ben tatlı dil bilmem ama kartlar yalan söylemez. Bu adam gidici duruyor. Üzülme, sen daha iyisini hak ediyorsun.",
  },
  {
    name: "FRANCESCO",
    meta: "İTALYAN · NEŞELİ · SOSYAL KELEBEK",
    portrait: PORTRAIT_FRANCESCO,
    quote:
      "Ciao bella! Bu kart çok güzel, çok güzel! Sen aşk var, ben görüyorum, tamam mı?",
  },
];

const meaningTags = ["neşe", "başarı", "canlılık"];

export default function HomePage() {
  return (
    <main className="w-full overflow-hidden bg-night-950 text-[19px]">
      {/* KAHRAMAN SAHNE */}
      <section className="relative h-[820px]">
        <Art
          html={HERO_SCENE}
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />
        <Art
          html={`<rect width="100%" height="100%" filter="url(#grain)"/>`}
          className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
          aria-hidden="true"
        />

        <div className="relative mx-auto flex max-w-[900px] flex-col items-center gap-3.5 px-8 pt-[430px] text-center">
          <p className="rounded-full border border-gold-700 bg-night-800/80 px-5 py-1.5 font-display text-[13px] tracking-[0.4em] text-gold-400">
            KADİM KUMLARIN FISILTISI
          </p>
          <h1 className="font-display text-[clamp(32px,5vw,62px)] font-bold leading-[1.1] text-[#fbe6b0] [text-shadow:0_2px_0_#7a4210,0_0_36px_rgba(240,170,70,0.6)]">
            Kartlar Masada,
            <br />
            Kader Ayakta
          </h1>
          <p className="max-w-[560px] text-[22px] leading-snug text-[#f1deb4] [text-shadow:0_2px_8px_#000]">
            Kartlarını kendin seç, anlamlarını hemen oku. İstersen Aysel, Feride
            ya da Francesco senin için yorumlasın.
          </p>
          <div className="mt-1.5 flex flex-wrap justify-center gap-3.5">
            <Link href="#masa" className={goldBtn}>
              KART ÇEK
            </Link>
            <Link href="#yorumcular" className={ghostBtn}>
              YORUMCULARI TANI
            </Link>
          </div>
        </div>
      </section>

      {/* FAL MASASI */}
      <section
        id="masa"
        className="relative border-t-[3px] border-gold-700 bg-gradient-to-b from-umber-800 to-night-900 px-8 pb-24 pt-16"
      >
        <Art
          html={`<rect width="100%" height="100%" filter="url(#grain)"/>`}
          className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-[1180px] flex-col items-center gap-2.5">
          <p className={eyebrow}>FAL MASASI</p>
          <h2 className={sectionTitle}>KARTLARINI SEÇ</h2>
          <p className="mb-5 text-center italic text-sand-300">
            Destede kartları karıştır, içinden hangisi seni çağırıyorsa onu çek.
          </p>

          <div className="relative flex w-full justify-center">
            {/* mumlar */}
            <Art
              html={CANDLE}
              width="70"
              height="170"
              viewBox="0 0 40 100"
              className="absolute left-[2%] top-10 hidden md:block"
              aria-hidden="true"
            />
            <Art
              html={CANDLE}
              width="70"
              height="170"
              viewBox="0 0 40 100"
              className="absolute right-[2%] top-10 hidden md:block"
              aria-hidden="true"
            />

            {/* masa yüzeyi */}
            <div
              className="relative flex h-[440px] w-full max-w-[980px] items-center justify-center rounded-md border-4 border-umber-600 shadow-[0_40px_60px_#000c,inset_0_0_80px_#000a] [transform-origin:50%_100%] [transform:perspective(1100px)_rotateX(16deg)]"
              style={{
                background:
                  "repeating-linear-gradient(90deg,#5a3418 0 120px,#4a2a12 120px 124px,#63391b 124px 250px,#3a2010 250px 254px)",
              }}
            >
              {/* kırmızı kumaş ve altın kenar */}
              <div className="relative flex h-[84%] w-[82%] items-center justify-center border-[3px] border-[#d9a441] bg-[radial-gradient(ellipse_at_50%_40%,#8a2a1a,#4a1008_80%)] shadow-[inset_0_0_70px_#000b] outline outline-1 outline-offset-[5px] outline-[#6a4010]">
                <Art
                  html={`<rect width="100%" height="22" fill="url(#hier)" opacity=".55"/>`}
                  width="100%"
                  height="22"
                  className="absolute left-0 top-1.5"
                  aria-hidden="true"
                />
                <Art
                  html={`<rect width="100%" height="22" fill="url(#hier)" opacity=".55"/>`}
                  width="100%"
                  height="22"
                  className="absolute bottom-1.5 left-0"
                  aria-hidden="true"
                />

                {/* deste */}
                <Art
                  html={`<use href="#back" y="6"/><use href="#back" y="3" x="2"/><use href="#back"/>`}
                  width="86"
                  height="146"
                  viewBox="0 0 100 170"
                  className="absolute left-[5%] top-[34%] -rotate-8 drop-shadow-[0_8px_10px_#000]"
                  aria-hidden="true"
                />

                {/* çekilen kartlar */}
                <div className="flex -translate-y-1.5 items-center gap-6">
                  <Art
                    html={`<use href="#back"/>`}
                    width="118"
                    height="200"
                    viewBox="0 0 100 170"
                    className="cd -rotate-5 drop-shadow-[0_12px_14px_#000]"
                    role="img"
                    aria-label="Kapalı kart"
                  />
                  <Art
                    html={SUN_CARD}
                    width="130"
                    height="220"
                    viewBox="0 0 100 170"
                    className="cd -translate-y-3 rotate-2 drop-shadow-[0_14px_18px_#000] drop-shadow-[0_0_14px_#f0b45a99]"
                    role="img"
                    aria-label="Güneş kartı"
                  />
                  <Art
                    html={`<use href="#back"/>`}
                    width="118"
                    height="200"
                    viewBox="0 0 100 170"
                    className="cd rotate-6 drop-shadow-[0_12px_14px_#000]"
                    role="img"
                    aria-label="Kapalı kart"
                  />
                </div>

                {/* fincan ve ankh */}
                <Art
                  html={CUP}
                  width="92"
                  height="70"
                  viewBox="0 0 92 70"
                  className="absolute bottom-[12%] right-[4%]"
                  aria-hidden="true"
                />
                <Art
                  html={ANKH}
                  width="30"
                  height="52"
                  viewBox="0 0 30 52"
                  className="absolute bottom-[10%] left-[30%] drop-shadow-[0_3px_4px_#000]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {/* açılım seçimi: gerçek açılım sayfalarına bağlanır */}
          <ul className="mt-7 flex flex-wrap justify-center gap-3">
            {spreads.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/tarot/${s.slug}`}
                  className="block border border-gold-800 bg-night-800 px-5 py-2.5 font-display text-[13px] tracking-[0.1em] text-[#e8c98a] shadow-[inset_0_0_0_3px_#1a0f07,inset_0_0_0_4px_#4a2a12] transition hover:border-gold-400"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DESTELER */}
      <section className="bg-gradient-to-b from-night-900 to-[#1d1109] px-8 py-16">
        <div className="mx-auto grid max-w-[1180px] gap-6 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
          {decks.map((d) => (
            <Link
              key={d.title}
              href={d.href}
              className={`${plaque} flex flex-col items-center gap-2.5 p-7 text-center`}
            >
              <Art
                html={d.art}
                width="100"
                height="120"
                viewBox="0 0 100 170"
                aria-hidden="true"
              />
              <span className="font-display text-[22px] tracking-[0.14em] text-gold-400">
                {d.title}
              </span>
              <span className="leading-snug text-sand-300">{d.text}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* YORUMCULAR */}
      <section
        id="yorumcular"
        className="relative scroll-mt-24 bg-[radial-gradient(ellipse_at_50%_0%,#4a2a12,#140a05_72%)] px-8 py-[72px]"
      >
        <Art
          html={`<rect width="100%" height="100%" filter="url(#grain)"/>`}
          className="pointer-events-none absolute inset-0 h-full w-full mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-[1240px] flex-col gap-9">
          <div className="text-center">
            <p className={eyebrow}>MASANIN YORUMCULARI</p>
            <h2 className={`${sectionTitle} mt-2`}>KİM BAKSIN KARTLARINA?</h2>
          </div>

          <div className="grid gap-7 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
            {readers.map((r) => (
              <article
                key={r.name}
                className="flex flex-col items-center gap-2.5 border-2 border-gold-700 bg-gradient-to-b from-[#2e1a0c] to-[#170d06] p-[30px_24px] text-center shadow-[inset_0_0_0_5px_#170d06,inset_0_0_0_6px_#6a4010,0_20px_40px_#000a]"
              >
                <Art
                  html={r.portrait}
                  width="210"
                  height="250"
                  viewBox="0 0 210 250"
                  role="img"
                  aria-label={`${r.name} portresi`}
                />
                <h3 className="font-display text-[26px] tracking-[0.12em] text-gold-400">
                  {r.name}
                </h3>
                <p className="font-display text-[13px] tracking-[0.22em] text-sand-400">
                  {r.meta}
                </p>
                <blockquote className="mt-1 border border-gold-800 bg-papyrus-200 p-[16px_20px] text-xl italic leading-snug text-papyrus-ink shadow-[0_6px_14px_#0008]">
                  “{r.quote}”
                </blockquote>
                <Link
                  href="/tarot"
                  className="mt-2 border border-gold-700 px-5 py-2 font-display text-[13px] tracking-[0.14em] transition hover:border-gold-400"
                >
                  MASASINA OTUR
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* KART ANLAMI (papirüs) */}
      <section
        id="anlam"
        className="scroll-mt-24 bg-gradient-to-b from-night-900 to-umber-800 px-8 py-[70px]"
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
            <p className="text-[15px] tracking-[0.12em] text-[#6a4010]">
              Tarot › Büyük Arkana › XIX
            </p>
            <h2 className="mb-2 mt-1.5 font-display text-4xl tracking-[0.08em] text-umber-600">
              Güneş
            </h2>
            <ul className="mb-3 flex flex-wrap gap-2">
              {meaningTags.map((t) => (
                <li key={t} className="border border-[#8a5a1c] px-3 py-0.5 text-base">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mb-3.5 text-[21px] leading-[1.45]">
              Güneş, bulutların dağıldığı ve işlerin yoluna girdiği zamanı
              anlatır. Açık ve sıcak bir dönemin işareti olarak okunur.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/tarot"
                className="bg-umber-600 px-5 py-2 font-display text-[13px] tracking-[0.12em] text-gold-400 hover:text-gold-300"
              >
                GENEL
              </Link>
              <Link
                href="/tarot"
                className="border border-umber-600 px-5 py-2 font-display text-[13px] tracking-[0.12em] text-umber-600 hover:text-umber-600"
              >
                AŞK
              </Link>
              <Link
                href="/tarot"
                className="border border-umber-600 px-5 py-2 font-display text-[13px] tracking-[0.12em] text-umber-600 hover:text-umber-600"
              >
                KARİYER
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ALT */}
      <footer className="border-t-[3px] border-gold-700 bg-night-950 px-8 pb-10 pt-8 text-center">
        <Art
          html={`<rect width="100%" height="30" fill="url(#hier)" opacity=".6"/>`}
          width="100%"
          height="30"
          className="mb-5 block"
          aria-hidden="true"
        />
        <Art
          html={EYE}
          width="64"
          height="36"
          viewBox="0 0 64 36"
          className="mx-auto"
          aria-hidden="true"
        />
        <p className="mb-1.5 mt-3 text-base text-sand-400">
          Yorumlar yapay zekâ ile üretilir ve eğlence amaçlıdır.
        </p>
        <p className="text-base text-sand-400">
          <Link href="/gizlilik">Gizlilik</Link> ·{" "}
          <Link href="/iletisim">İletişim</Link> ·{" "}
          <Link href="/hakkimizda">Hakkımızda</Link> · © Tarotbacılar
        </p>
      </footer>
    </main>
  );
}
