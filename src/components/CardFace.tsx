import type { Card } from "@/data";
import Art from "./egypt/Art";
import { ANGEL_CARD } from "./egypt/artwork";

const SUIT_GLYPH: Record<string, { glyph: string; color: string }> = {
  Kupa: { glyph: "♥", color: "#a8261a" },
  Karo: { glyph: "♦", color: "#a8261a" },
  Maça: { glyph: "♠", color: "#1f1209" },
  Sinek: { glyph: "♣", color: "#1f1209" },
};

const RANK_LABEL: Record<string, string> = { As: "A", Vale: "J", Kız: "Q", Papaz: "K" };

type Props = {
  card: Card;
  /** Aşağıdaki kartlarda true: tarayıcı tembel yüklesin */
  priority?: boolean;
  /** thumb: liste önizlemesi (240px WebP). full: kart sayfası (300px WebP). Varsayılan thumb */
  variant?: "thumb" | "full";
  className?: string;
};

/** Kartın yüzü: tarot için JPG, melek ve katina için orijinal SVG çizim. */
export default function CardFace({ card, priority = false, variant = "thumb", className = "" }: Props) {
  if (card.imageUrl) {
    // Görseller build öncesi scripts/optimize-images.mjs ile küçültülüp commit edilir; çalışma zamanında dönüşüm yok.
    const full = variant === "full";
    const at = (folder: string) => card.imageUrl!.replace("/cards/tarot/", `/cards/tarot/${folder}/`).replace(/\.jpg$/, ".webp");
    const src = at(full ? "webp" : "thumb");
    // Liste: 3-6 sütunlu ızgarada kart en fazla 160px görünür; 160w ve 240w seçenekleri
    const srcSet = full ? undefined : `${at("thumb-160")} 160w, ${at("thumb")} 240w`;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        srcSet={srcSet}
        sizes={full ? undefined : "(min-width: 768px) 160px, 30vw"}
        alt={`${card.name} tarot kartı görseli`}
        width={full ? 300 : 240}
        height={full ? 527 : 421}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`h-auto w-full rounded-md border-2 border-gold-700 shadow-[0_10px_24px_#000a] ${className}`}
      />
    );
  }

  if (card.deck === "ANGEL") {
    return (
      <Art
        html={`${ANGEL_CARD}<text x="50" y="146" text-anchor="middle" class="font-display" font-size="9" font-weight="700" fill="#fbe19a">${card.name.toUpperCase()}</text>`}
        viewBox="0 0 100 170"
        role="img"
        aria-label={`${card.name} melek kartı`}
        className={`h-auto w-full drop-shadow-[0_10px_18px_#000a] ${className}`}
      />
    );
  }

  const suit = SUIT_GLYPH[card.suit ?? ""] ?? SUIT_GLYPH.Kupa;
  const rank = card.name.split(" ").slice(1).join(" ");
  const label = RANK_LABEL[rank] ?? rank;
  return (
    <Art
      html={`<rect x="1" y="1" width="98" height="168" rx="6" fill="#f3e2b8" stroke="#b9822e" stroke-width="2"/><text x="12" y="28" font-size="22" font-weight="700" font-family="serif" fill="${suit.color}">${label}</text><text x="12" y="48" font-size="20" font-family="serif" fill="${suit.color}">${suit.glyph}</text><text x="50" y="104" text-anchor="middle" font-size="52" font-family="serif" fill="${suit.color}">${suit.glyph}</text><text x="88" y="142" text-anchor="end" font-size="22" font-weight="700" font-family="serif" fill="${suit.color}" transform="rotate(180 82 136)">${label}</text>`}
      viewBox="0 0 100 170"
      role="img"
      aria-label={`${card.name} iskambil kartı`}
      className={`h-auto w-full drop-shadow-[0_10px_18px_#000a] ${className}`}
    />
  );
}
