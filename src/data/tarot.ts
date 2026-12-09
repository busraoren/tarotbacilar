import type { Card, CardContent, CardDetail } from "./types";
import majorJson from "./buyuk-arkana.json";
import { cupsContent } from "./raw/tarot-cups";
import { wandsContent } from "./raw/tarot-wands";
import { swordsContent } from "./raw/tarot-swords";
import { pentaclesContent } from "./raw/tarot-pentacles";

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

const rankNames = [
  "Ası", "İkilisi", "Üçlüsü", "Dörtlüsü", "Beşlisi", "Altılısı", "Yedilisi",
  "Sekizlisi", "Dokuzlusu", "Onlusu", "Prensi", "Şövalyesi", "Kraliçesi", "Kralı",
];
const rankSlugs = [
  "asi", "ikilisi", "uclusu", "dortlusu", "beslisi", "altilisi", "yedilisi",
  "sekizlisi", "dokuzlusu", "onlusu", "prensi", "sovalyesi", "kralicesi", "krali",
];

const minorSuits: { slug: string; name: string; file: string; content: CardContent[] }[] = [
  { slug: "kupa", name: "Kupa", file: "Cups", content: cupsContent },
  { slug: "degnek", name: "Değnek", file: "Wands", content: wandsContent },
  { slug: "kilic", name: "Kılıç", file: "Swords", content: swordsContent },
  { slug: "tilsim", name: "Tılsım", file: "Pentacles", content: pentaclesContent },
];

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

const minor: Card[] = minorSuits.flatMap((suit) =>
  suit.content.map((c, i) => ({
    deck: "TAROT" as const,
    arcana: "minor" as const,
    slug: `${suit.slug}-${rankSlugs[i]}`,
    name: `${suit.name} ${rankNames[i]}`,
    number: i + 1,
    suit: suit.name,
    keywords: c.keywords,
    meaningGeneral: c.meaningGeneral,
    meaningLove: c.meaningLove,
    meaningCareer: c.meaningCareer,
    imageUrl: `/cards/tarot/${suit.file}${String(i + 1).padStart(2, "0")}.jpg`,
  })),
);

/** 78 tarot kartı: önce 22 Büyük Arkana, sonra Kupa, Değnek, Kılıç, Tılsım */
export const tarotCards: Card[] = [...major, ...minor];
