import Link from "next/link";
import Art from "./egypt/Art";
import { LOGO } from "./egypt/artwork";

const desktopLinks = [
  { href: "/tarot", label: "Tarot" },
  { href: "/melek", label: "Melek" },
  { href: "/katina", label: "Katina" },
  { href: "/#yorumcular", label: "Yorumcular" },
  { href: "/tarot/kartlar", label: "Kart Anlamları" },
];

const menuLinks = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/tarot", label: "Tarot Açılımları" },
  { href: "/tarot/kartlar", label: "78 Tarot Kartı Anlamı" },
  { href: "/melek", label: "Melek Kartları" },
  { href: "/katina", label: "Katina Falı" },
  { href: "/tarot-nedir", label: "Tarot Nedir?" },
  { href: "/nasil-calisir", label: "Nasıl Çalışır?" },
  { href: "/kelt-haci-nasil-okunur", label: "Kelt Haçı Nasıl Okunur?" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-night-950/95 md:backdrop-blur">
      {/* hiyeroglif bandı yalnızca masaüstünde */}
      <Art
        html={`<rect width="100%" height="30" fill="url(#hier)"/>`}
        width="100%"
        height="30"
        className="hidden border-b-2 border-gold-700 bg-umber-800 md:block"
        aria-hidden="true"
      />

      <div className="relative border-b-2 border-gold-700 bg-night-800 md:border-b-0 md:bg-transparent">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 pl-4 pr-3 md:h-auto md:flex-wrap md:gap-4 md:px-8 md:py-4">
          <Link href="/" className="flex min-h-11 items-center gap-2.5 md:gap-3">
            <Art
              html={LOGO}
              viewBox="0 0 52 52"
              className="h-9 w-9 md:h-[52px] md:w-[52px]"
              aria-hidden="true"
            />
            <span className="flex flex-col">
              <span className="font-display text-[19px] font-bold tracking-[0.14em] text-gold-400 md:text-2xl md:tracking-[0.2em]">
                TAROTBACILAR
              </span>
              <span className="hidden text-base italic tracking-[0.08em] text-sand-300 md:block">
                tarot · melek · katina
              </span>
            </span>
          </Link>

          <nav aria-label="Ana menü" className="hidden flex-wrap items-center gap-x-1 md:flex">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center px-3 font-display text-sm uppercase tracking-[0.12em] text-sand-200 transition-colors hover:text-gold-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Telefon menüsü: JavaScript gerektirmez */}
          <details className="group md:hidden">
            <summary
              aria-label="Menüyü aç veya kapat"
              className="flex h-11 w-11 cursor-pointer list-none items-center justify-center border border-gold-700 [&::-webkit-details-marker]:hidden"
            >
              <svg width="22" height="16" viewBox="0 0 22 16" aria-hidden="true">
                <path d="M0 1H22M0 8H22M0 15H22" stroke="#f3d489" strokeWidth="2" />
              </svg>
            </summary>
            <nav
              aria-label="Site menüsü"
              className="absolute inset-x-0 top-16 max-h-[calc(100dvh-8rem)] overflow-y-auto border-b-2 border-gold-700 bg-night-900 px-4 py-2 shadow-[0_20px_30px_#000c]"
            >
              <ul>
                {menuLinks.map((l) => (
                  <li key={l.href} className="border-b border-umber-600 last:border-0">
                    <Link
                      href={l.href}
                      className="flex min-h-12 items-center text-lg text-sand-200"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
