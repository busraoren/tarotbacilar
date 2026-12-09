import type { Card } from "./types";
import { katinaContent } from "./raw/katina";

const suits = [
  { key: "kupa", name: "Kupa" },
  { key: "maca", name: "Maça" },
  { key: "karo", name: "Karo" },
  { key: "sinek", name: "Sinek" },
] as const;

const rankNames = ["As", "2", "3", "4", "5", "6", "7", "8", "9", "10", "Vale", "Kız", "Papaz"];
const rankSlugs = ["as", "2", "3", "4", "5", "6", "7", "8", "9", "10", "vale", "kiz", "papaz"];

/** 52 katina kartı (iskambil destesi). Görseli yok; sayfalar kartı SVG ile çizer. */
export const katinaCards: Card[] = suits.flatMap((suit) =>
  katinaContent[suit.key].map((c, i) => ({
    deck: "KATINA" as const,
    arcana: "katina" as const,
    slug: `${suit.key}-${rankSlugs[i]}`,
    name: `${suit.name} ${rankNames[i]}`,
    number: i + 1,
    suit: suit.name,
    keywords: c.keywords,
    meaningGeneral: c.meaningGeneral,
    meaningLove: c.meaningLove,
    meaningCareer: c.meaningCareer,
    imageUrl: null,
  })),
);
