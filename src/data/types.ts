export type DeckType = "TAROT" | "ANGEL" | "KATINA";

/** İçerik türü: Büyük Arkana, Küçük Arkana, Melek, Katina */
export type Arcana = "major" | "minor" | "melek" | "katina";

/** Kaynak kontrollü uzun içerik (şu an yalnızca Büyük Arkana). Alanlar buyuk-arkana.json ile birebir aynıdır. */
export type CardDetail = {
  /** Yalnızca Büyük Arkana */
  roman?: string;
  aliases?: string[];
  story: string;
  message: string;
  origin: string;
  symbolism: { symbol: string; meaning: string }[];
  /** Büyük Arkana'da var, Küçük Arkana'da yok */
  mythology?: string;
  /** Küçük Arkana: Waite kehanet anlamları */
  waite?: { upright: string; reversed: string };
  /** Melek kartlarında yok */
  esoteric?: string;
  inReading?: string;
  pairings?: string[];
  legends: { type: "söylence" | "batıl inanç" | "tartışma"; claim: string; reality: string }[];
  faq: { q: string; a: string }[];
  sources: string[];
};

/** Bir kartın tüm sayfalarda kullanılan tek biçimi. */
export type Card = {
  deck: DeckType;
  arcana: Arcana;
  slug: string;
  name: string;
  number: number;
  /** Büyük Arkana, Kupa, Değnek, Kılıç, Tılsım; Katina için Kupa/Maça/Karo/Sinek; Melek için "Melek" */
  suit: string | null;
  keywords: string[];
  meaningGeneral: string;
  meaningLove: string;
  meaningCareer: string;
  /** Örn. /cards/tarot/19-TheSun.jpg. Görseli olmayan kartlar için null. */
  imageUrl: string | null;
  /** Uzun içerik; yoksa sayfa kısa düzende gösterilir */
  detail?: CardDetail;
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
