import Link from "next/link";
import { TAB_ICONS } from "./egypt/artwork";

const tabs = [
  { href: "/", label: "ANA", d: TAB_ICONS.home },
  { href: "/tarot", label: "TAROT", d: TAB_ICONS.tarot },
  { href: "/melek", label: "MELEK", d: TAB_ICONS.angel },
  { href: "/katina", label: "KATİNA", d: TAB_ICONS.katina },
  { href: "/#yorumcular", label: "YORUM", d: TAB_ICONS.comment },
];

/** Telefonda (768px altı) sabit alt sekme çubuğu */
export default function BottomTabs() {
  return (
    <nav
      aria-label="Hızlı gezinme"
      className="fixed inset-x-0 bottom-0 z-40 grid h-[72px] grid-cols-5 border-t-2 border-gold-700 bg-night-800 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {tabs.map((t) => (
        <Link
          key={t.href}
          href={t.href}
          className="flex min-h-11 flex-col items-center justify-center gap-1 font-display text-[13px] tracking-[0.02em] text-gold-400"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d={t.d}
              fill="none"
              stroke="#e8b85a"
              strokeWidth="1.6"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
