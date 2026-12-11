import type { Card } from "@/data";
import Art from "./egypt/Art";
import images from "@/data/card-images.json";
import { ANGEL_CARD } from "./egypt/artwork";

const SUIT_GLYPH: Record<string, { glyph: string; color: string }> = {
  Kupa: { glyph: "♥", color: "#a8261a" },
  Karo: { glyph: "♦", color: "#a8261a" },
  Maça: { glyph: "♠", color: "#1f1209" },
  Sinek: { glyph: "♣", color: "#1f1209" },
};

type ImageEntry = { w: Record<number, { avif: string; webp: string }>; blur: string };
const IMG_BASE = "/cards/tarot/opt";

const RANK_LABEL: Record<string, string> = { As: "A", Vale: "J", Kız: "Q", Papaz: "K" };

type Props = {
  card: Card;
  /** Aşağıdaki kartlarda true: tarayıcı tembel yüklesin */
  /** İlk ekrandaki kartlar: loading="eager" */
  priority?: boolean;
  /** Yalnızca en önemli 1-2 görsel: fetchpriority="high" */
  high?: boolean;
  /** thumb: liste önizlemesi (160w öncelikli). full: kart sayfası (300w öncelikli). Varsayılan thumb */
  variant?: "thumb" | "full";
  className?: string;
};

/** Kartın yüzü: tarot için JPG, melek ve katina için orijinal SVG çizim. */
export default function CardFace({ card, priority = false, high = false, variant = "thumb", className = "" }: Props) {
  if (card.imageUrl) {
    // Görseller build öncesi scripts/optimize-images.mjs ile üretilir (AVIF + WebP, 160w/300w); çalışma zamanında dönüşüm yok.
    const key = card.imageUrl.split("/").pop()!.replace(/\.jpg$/, "");
    const img = (images as Record<string, ImageEntry>)[key];
    if (img) {
      const full = variant === "full";
      const url = (n: string) => `${IMG_BASE}/${n}`;
      const set = (ext: "avif" | "webp") => `${url(img.w[160][ext])} 160w, ${url(img.w[300][ext])} 300w`;
      const sizes = full ? "(min-width: 768px) 260px, 220px" : "(min-width: 768px) 160px, 30vw";
      return (
        // Sabit en-boy oranlı kutu + çok küçük bulanık önizleme: görsel gelene kadar yer tutar, kayma olmaz
        <span
          className={`block aspect-[300/527] overflow-hidden rounded-md border-2 border-gold-700 bg-cover shadow-[0_10px_24px_#000a] ${className}`}
          style={{ backgroundImage: `url(${img.blur})` }}
        >
          <picture>
            <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
            <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
            <img
              src={url(img.w[full ? 300 : 160].webp)}
              alt={`${card.name} tarot kartı görseli`}
              width={300}
              height={527}
              sizes={sizes}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              fetchPriority={high ? "high" : undefined}
              className="block h-full w-full"
            />
          </picture>
        </span>
      );
    }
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
