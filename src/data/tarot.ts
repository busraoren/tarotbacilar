import type { Card, CardDetail } from "./types";
import majorJson from "./buyuk-arkana.json";
import minorJson from "./kucuk-arkana.json";

// Görsel dosya adları public/cards/tarot altında. Netlify büyük/küçük harfe duyarlıdır: DEĞİŞTİRME.
const majorImages = [
  "00-TheFool.jpg",
  "01-TheMagician.jpg",
  "02-TheHighPriestess.jpg",
  "03-TheEmpress.jpg",
  "04-TheEmperor.jpg",
  "05-TheHierophant.jpg",
  "06-TheLovers.jpg",
  "07-TheChariot.jpg",
  "08-Strength.jpg",
  "09-TheHermit.jpg",
  "10-WheelOfFortune.jpg",
  "11-Justice.jpg",
  "12-TheHangedMan.jpg",
  "13-Death.jpg",
  "14-Temperance.jpg",
  "15-TheDevil.jpg",
  "16-TheTower.jpg",
  "17-TheStar.jpg",
  "18-TheMoon.jpg",
  "19-TheSun.jpg",
  "20-Judgement.jpg",
  "21-TheWorld.jpg",
];

/** Takım anahtarı (JSON) -> görünen ad ve görsel dosya öneki */
const suits: Record<string, { name: string; file: string }> = {
  kupa: { name: "Kupa", file: "Cups" },
  degnek: { name: "Değnek", file: "Wands" },
  kilic: { name: "Kılıç", file: "Swords" },
  tilsim: { name: "Tılsım", file: "Pentacles" },
};

/** Büyük Arkana: buyuk-arkana.json, Küçük Arkana: kucuk-arkana.json (alanlar aynen kullanılır) */
const major: Card[] = majorJson.map((c) => ({
  deck: "TAROT",
  arcana: "major",
  slug: c.slug,
  name: c.name,
  number: c.number,
  suit: "Büyük Arkana",
  keywords: c.keywords,
  meaningGeneral: c.meaningGeneral,
  meaningLove: c.meaningLove,
  meaningCareer: c.meaningCareer,
  imageUrl: `/cards/tarot/${majorImages[c.number]}`,
  detail: {
    roman: c.roman,
    aliases: "aliases" in c ? (c.aliases as string[]) : undefined,
    story: c.story,
    message: c.message,
    origin: c.origin,
    symbolism: c.symbolism,
    mythology: c.mythology,
    esoteric: c.esoteric,
    inReading: c.inReading,
    pairings: c.pairings,
    legends: c.legends as CardDetail["legends"],
    faq: c.faq,
    sources: c.sources,
  },
}));

const minor: Card[] = minorJson.map((c) => {
  const suit = suits[c.suit];
  return {
    deck: "TAROT" as const,
    arcana: "minor" as const,
    slug: c.slug,
    name: c.name,
    number: c.rank,
    suit: suit.name,
    keywords: c.keywords,
    meaningGeneral: c.meaningGeneral,
    meaningLove: c.meaningLove,
    meaningCareer: c.meaningCareer,
    imageUrl: `/cards/tarot/${suit.file}${String(c.rank).padStart(2, "0")}.jpg`,
    detail: {
      story: c.story,
      message: c.message,
      origin: c.origin,
      waite: c.waite,
      symbolism: c.symbolism,
      esoteric: c.esoteric,
      inReading: c.inReading,
      pairings: c.pairings,
      legends: c.legends as CardDetail["legends"],
      faq: c.faq,
      sources: c.sources,
    },
  };
});

/** 78 tarot kartı: önce 22 Büyük Arkana, sonra Kupa, Değnek, Kılıç, Tılsım */
export const tarotCards: Card[] = [...major, ...minor];
