import type { Card } from "./types";
import { angelContent } from "./raw/angel";

/** 22 melek kartı. Görseli yok; sayfalar kartı SVG ile çizer. */
export const angelCards: Card[] = angelContent.map((c, i) => ({
  deck: "ANGEL",
  arcana: "melek",
  slug: c.slug,
  name: c.name,
  number: i + 1,
  suit: "Melek",
  keywords: c.keywords,
  meaningGeneral: c.meaningGeneral,
  meaningLove: c.meaningLove,
  meaningCareer: c.meaningCareer,
  imageUrl: null,
}));
