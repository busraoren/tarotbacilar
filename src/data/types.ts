export type DeckType = "TAROT" | "ANGEL" | "KATINA";

/** Bir kartın tüm sayfalarda kullanılan tek biçimi. */
export type Card = {
  deck: DeckType;
  slug: string;
  name: string;
  number: number;
  /** Büyük Arkana, Kupa, Asa, Kılıç, Tılsım; Katina için Kupa/Maça/Karo/Sinek; Melek için "Melek" */
  suit: string | null;
  keywords: string[];
  meaningGeneral: string;
  meaningLove: string;
  meaningCareer: string;
  /** Örn. /cards/tarot/19-TheSun.jpg. Görseli olmayan kartlar için null. */
  imageUrl: string | null;
};

/** Ham içerik: ad, slug ve görsel yolu birleştirme aşamasında üretilir. */
export type CardContent = {
  keywords: string[];
  meaningGeneral: string;
  meaningLove: string;
  meaningCareer: string;
};

export type NamedCardContent = CardContent & { slug: string; name: string };

export type SpreadTopic = "ask" | "kariyer" | "genel";

export type SpreadContent = {
  /** <title> için kısa, aranan ifadeyi içeren başlık (en çok ~55 karakter, "| Tarotbacılar" eklenmeden) */
  seoTitle: string;
  /** meta description, 130-160 karakter */
  seoDescription: string;
  topics: SpreadTopic[];
  /** "X açılımı nedir?" bölümü, 2 paragraf */
  whatIs: string[];
  /** hangi sorularda kullanılır, 3-4 madde */
  whenToUse: string[];
  /** spreads.ts'teki positions ile aynı sırada, her pozisyon için 1-2 cümle */
  positionNotes: string[];
  /** nasıl okunur, 2-3 paragraf */
  howToRead: string[];
  /** 4-5 soru-cevap */
  faq: { q: string; a: string }[];
};
