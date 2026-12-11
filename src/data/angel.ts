import type { Card, CardDetail } from "./types";
import melek from "./melek.json";

type Raw = Omit<CardDetail, "roman" | "mythology" | "waite" | "esoteric" | "inReading" | "pairings"> & {
  number: number;
  slug: string;
  name: string;
  keywords: string[];
  meaningGeneral: string;
  meaningLove: string;
  meaningCareer: string;
};

/**
 * 33 melek kartı: 1-22 sitedeki sıra (adlar özgün), 23-33 ek kartlar. Kaynak: melek.json.
 * Görseli yok; sayfalar kartı SVG ile çizer.
 */
export const angelCards: Card[] = (melek as Raw[])
  .slice()
  .sort((a, b) => a.number - b.number)
  .map((c) => ({
    deck: "ANGEL",
    arcana: "melek",
    slug: c.slug,
    name: c.name,
    number: c.number,
    suit: "Melek",
    keywords: c.keywords,
    meaningGeneral: c.meaningGeneral,
    meaningLove: c.meaningLove,
    meaningCareer: c.meaningCareer,
    imageUrl: null,
    detail: {
      aliases: (c as { aliases?: string[] }).aliases,
      story: c.story,
      message: c.message,
      origin: c.origin,
      symbolism: c.symbolism,
      legends: c.legends,
      faq: c.faq,
      sources: c.sources,
    },
  }));
