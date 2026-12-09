import Link from "next/link";
import Art from "./egypt/Art";
import { LOGO } from "./egypt/artwork";

const links = [
  { href: "/tarot", label: "Tarot" },
  { href: "/melek", label: "Melek" },
  { href: "/katina", label: "Katina" },
  { href: "/#yorumcular", label: "Yorumcular" },
  { href: "/#anlam", label: "Kart Anlamları" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-night-950/90 backdrop-blur">
      {/* hiyeroglif bandı */}
      <Art
        html={`<rect width="100%" height="30" fill="url(#hier)"/>`}
        width="100%"
        height="30"
        className="block border-b-2 border-gold-700 bg-umber-800"
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-8 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Art html={LOGO} width="52" height="52" viewBox="0 0 52 52" aria-hidden="true" />
          <span className="flex flex-col">
            <span className="font-display text-2xl font-bold tracking-[0.2em] text-gold-400">
              TAROTBACILAR
            </span>
            <span className="text-[15px] italic tracking-[0.08em] text-sand-400">
              tarot · melek · katina
            </span>
          </span>
        </Link>

        <nav aria-label="Ana menü" className="flex flex-wrap items-center gap-x-7 gap-y-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-display text-[13px] uppercase tracking-[0.14em] text-sand-300 transition-colors hover:text-gold-300"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
