export type SpreadPosition = {
  /** Pozisyonun adı, AI yorumunda da kullanılacak */
  label: string;
  /** Yatay konum: masa genişliğinin yüzdesi (kartın merkezi) */
  x: number;
  /** Dikey konum: masa yüksekliğinin yüzdesi (kartın merkezi) */
  y: number;
  /** Sabit dönüş açısı (derece). Kesişen kartlar için 90 gibi */
  rotate?: number;
  /** Üst üste binen kartlarda katman sırası */
  z?: number;
};

export type Spread = {
  slug: string;
  name: string;
  description: string;
  /** Masa alanının en/boy oranı (genişlik / yükseklik) */
  aspect: number;
  positions: SpreadPosition[];
};

export const spreads: Spread[] = [
  {
    slug: "tek-kart",
    name: "Tek Kart",
    description: "Günün mesajı ya da kısa bir sorunun hızlı cevabı için.",
    aspect: 1,
    positions: [{ label: "Mesaj", x: 50, y: 50 }],
  },
  {
    slug: "uc-kart",
    name: "3 Kartlık Açılım",
    description: "Geçmiş, şimdi ve geleceği gösteren klasik açılım.",
    aspect: 1.6,
    positions: [
      { label: "Geçmiş", x: 20, y: 52 },
      { label: "Şimdi", x: 50, y: 48 },
      { label: "Gelecek", x: 80, y: 52 },
    ],
  },
  {
    slug: "kelt-haci",
    name: "Kelt Haçı",
    description: "Bir durumu tüm yönleriyle inceleyen 10 kartlık derin açılım.",
    aspect: 1.25,
    positions: [
      { label: "Mevcut Durum", x: 30, y: 50, z: 1 },
      { label: "Engel / Meydan Okuma", x: 30, y: 50, rotate: 90, z: 2 },
      { label: "Temel / Kök Neden", x: 30, y: 80 },
      { label: "Yakın Geçmiş", x: 10, y: 50 },
      { label: "Bilinçli Hedef", x: 30, y: 20 },
      { label: "Yakın Gelecek", x: 50, y: 50 },
      { label: "Sen / Tutumun", x: 80, y: 86 },
      { label: "Çevre Etkileri", x: 80, y: 62 },
      { label: "Umutlar ve Korkular", x: 80, y: 38 },
      { label: "Sonuç", x: 80, y: 14 },
    ],
  },
    {
    slug: "dort-kart",
    name: "4 Kartlık Açılım",
    description: "Durumu, engeli, tavsiyeyi ve sonucu gösteren pratik açılım.",
    aspect: 1.8,
    positions: [
      { label: "Durum", x: 14, y: 52 },
      { label: "Engel", x: 38, y: 47 },
      { label: "Tavsiye", x: 62, y: 53 },
      { label: "Sonuç", x: 86, y: 48 },
    ],
  },
  {
    slug: "bes-kart",
    name: "5 Kartlık Haç Açılımı",
    description: "Merkezdeki durumu dört yönden değerlendiren haç dizilimi.",
    aspect: 1.25,
    positions: [
      { label: "Mevcut Durum", x: 50, y: 50, z: 2 },
      { label: "Geçmiş", x: 22, y: 50 },
      { label: "Gelecek", x: 78, y: 50 },
      { label: "Hedef", x: 50, y: 17 },
      { label: "Temel", x: 50, y: 83 },
    ],
  },
  {
    slug: "alti-kart",
    name: "6 Kartlık Açılım",
    description: "Geçmişten sonuca iki sıralı, dengeli bir bakış.",
    aspect: 1.5,
    positions: [
      { label: "Geçmiş", x: 22, y: 26 },
      { label: "Şimdi", x: 50, y: 24 },
      { label: "Yakın Gelecek", x: 78, y: 26 },
      { label: "Engel", x: 22, y: 74 },
      { label: "Çevre Etkisi", x: 50, y: 76 },
      { label: "Sonuç", x: 78, y: 74 },
    ],
  },
  {
    slug: "yedi-kart",
    name: "7 Kartlık Yıldız Açılımı",
    description: "Ortadaki ana kartın etrafında altı etkiyi gösteren açılım.",
    aspect: 1.25,
    positions: [
      { label: "Ana Konu", x: 50, y: 50, z: 3 },
      { label: "Geçmiş", x: 24, y: 28, z: 1 },
      { label: "Şimdi", x: 50, y: 28, z: 2 },
      { label: "Gelecek", x: 76, y: 28, z: 1 },
      { label: "Engel", x: 24, y: 72, z: 1 },
      { label: "Tavsiye", x: 50, y: 72, z: 2 },
      { label: "Sonuç", x: 76, y: 72, z: 1 },
    ],
  },
];

export function getSpread(slug: string): Spread | undefined {
  return spreads.find((s) => s.slug === slug);
}