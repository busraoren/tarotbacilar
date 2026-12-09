import Link from "next/link";
import Art from "./egypt/Art";
import { EYE } from "./egypt/artwork";
import AiNote from "./AiNote";

const groups = [
  {
    title: "Kartlar",
    links: [
      { href: "/tarot", label: "Tarot Açılımları" },
      { href: "/tarot/kartlar", label: "Tarot Kartı Anlamları" },
      { href: "/melek", label: "Melek Kartları" },
      { href: "/katina", label: "Katina Falı" },
    ],
  },
  {
    title: "Rehber",
    links: [
      { href: "/tarot-nedir", label: "Tarot Nedir?" },
      { href: "/nasil-calisir", label: "Nasıl Çalışır?" },
      { href: "/kelt-haci-nasil-okunur", label: "Kelt Haçı Nasıl Okunur?" },
    ],
  },
  {
    title: "Kurumsal",
    links: [
      { href: "/hakkimizda", label: "Hakkımızda" },
      { href: "/iletisim", label: "İletişim" },
      { href: "/gizlilik", label: "Gizlilik" },
      { href: "/cerez-politikasi", label: "Çerez Politikası" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t-[3px] border-gold-700 bg-night-950 px-5 pb-10 pt-8 md:px-8">
      <Art
        html={`<rect width="100%" height="30" fill="url(#hier)" opacity=".6"/>`}
        width="100%"
        height="30"
        className="mb-6 hidden md:block"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <p className="mb-2 font-display text-sm tracking-[0.18em] text-gold-400">
              {g.title.toUpperCase()}
            </p>
            <ul>
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center text-lg text-sand-200 hover:text-gold-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Art html={EYE} width="64" height="36" viewBox="0 0 64 36" className="mx-auto" aria-hidden="true" />
        <AiNote className="mt-3" />
        <p className="mt-1 text-base text-sand-300">© Tarotbacılar</p>
      </div>
    </footer>
  );
}
