export type SpreadPosition = {
  /** Pozisyonun adı, AI yorumunda da kullanılacak */
  label: string;
  /** Yatay konum: masa genişliğinin yüzdesi (kartın merkezi) */
  x: number;
  /** Dikey konum: masa yüksekliğinin yüzdesi (kartın merkezi) */
  y: number;
  /** Sabit dönüş açısı (derece). Eksi değer sola yatırır */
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
  /** Kart genişliği (masa genişliğinin yüzdesi). Verilmezse kart sayısına göre seçilir */
    /** Kart genişliği (masa genişliğinin yüzdesi). Verilmezse kart sayısına göre seçilir */
  cardWidth?: number;
  /** Masanın en geniş hali (piksel). Verilmezse 896 */
  tableWidth?: number;
  /** Dizi sırası = kullanıcının kart seçme sırası */
  positions: SpreadPosition[];
};

/**
 * Bir sıra kartı x1 ile x2 arasına eşit aralıkla dizer.
 * wob: her karta verilen küçük dikey kayma (masadaki organik görünüm için)
 */
function row(
  labels: string[],
  y: number,
  x1: number,
  x2: number,
  wob: number[] = [],
  z = 1,
): SpreadPosition[] {
  const n = labels.length;
  return labels.map((label, i) => ({
    label,
    x: n === 1 ? (x1 + x2) / 2 : x1 + ((x2 - x1) * i) / (n - 1),
    y: y + (wob[i] ?? 0),
    z,
  }));
}

/** İki sıranın ortasında, hafif yatık duran ve komşu kartların üstüne binen ana kart */
function middle(label: string, rotate = -28): SpreadPosition {
  return { label, x: 50, y: 50, rotate, z: 5 };
}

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
    aspect: 1.93,
    cardWidth: 23.3,
    tableWidth: 494,
    positions: row(
      ["Geçmiş", "Şimdi", "Gelecek"],
      50, 19.7, 80.3, [1, -1, 1],
    ),
  },
  {
    slug: "dort-kart",
    name: "4 Kartlık Açılım",
    description: "Durumu, engeli, tavsiyeyi ve sonucu gösteren pratik açılım.",
    aspect: 2.51,
    cardWidth: 17.9,
    tableWidth: 644,
    positions: row(
      ["Durum", "Engel", "Tavsiye", "Sonuç"],
      50, 15.2, 84.8, [-1, 1, -1, 1],
    ),
  },
  {
    slug: "bes-kart",
    name: "5 Kartlık Açılım",
    description: "Geçmişten sonuca beş kartı yan yana okuyan açılım.",
    aspect: 3.09,
    cardWidth: 14.5,
    tableWidth: 793,
    positions: row(
      ["Geçmiş", "Şimdi", "Engel", "Tavsiye", "Sonuç"],
      50, 12.3, 87.7, [-1, 1, -1, 1, -1],
    ),
  },
  {
    slug: "alti-kart",
    name: "6 Kartlık Açılım",
    description: "Geçmişten sonuca iki sıralı, dengeli bir bakış.",
    aspect: 0.99,
    cardWidth: 23.3,
    tableWidth: 494,
    positions: [
      ...row(["Geçmiş", "Şimdi", "Yakın Gelecek"], 25.8, 19.7, 80.3, [-0.8, 1, -0.8]),
      ...row(["Engel", "Çevre Etkisi", "Sonuç"], 74.2, 19.7, 80.3, [0.8, -1, 0.8]),
    ],
  },
  {
    slug: "yedi-kart",
    name: "7 Kartlık Yıldız Açılımı",
    description: "Ortadaki ana kartın etrafında altı etkiyi gösteren açılım.",
    aspect: 0.86,
    cardWidth: 23.3,
    tableWidth: 494,
    positions: [
      middle("Ana Konu"),
      ...row(["Geçmiş", "Şimdi", "Gelecek"], 22.4, 19.7, 80.3, [-0.8, 1, -0.8]),
      ...row(["Engel", "Tavsiye", "Sonuç"], 77.6, 19.7, 80.3, [0.8, -1, 0.8]),
    ],
  },
  {
    slug: "sekiz-kart",
    name: "8 Kartlık Açılım",
    description: "Geçmişten sonuca iki sıralı, ayrıntılı bir yol haritası.",
    aspect: 1.3,
    cardWidth: 17.9,
    tableWidth: 644,
    positions: [
      ...row(
        ["Geçmiş", "Şimdi", "Yakın Gelecek", "Uzak Gelecek"],
        25.8, 15.2, 84.8, [-0.8, 1, -1, 0.8],
      ),
      ...row(
        ["Engel", "Çevre Etkisi", "Umutlar ve Korkular", "Sonuç"],
        74.2, 15.2, 84.8, [0.8, -1, 1, -0.8],
      ),
    ],
  },
  {
    slug: "dokuz-kart",
    name: "9 Kartlık Açılım",
    description: "Ortadaki ana konuyu çevresindeki etkilerle birlikte okuyan açılım.",
    aspect: 1.13,
    cardWidth: 17.9,
    tableWidth: 644,
    positions: [
      middle("Ana Konu"),
      ...row(
        ["Geçmiş", "Bilinçli Düşünce", "Bilinçaltı", "Gelecek"],
        22.4, 15.2, 84.8, [-0.8, 1, -1, 0.8],
      ),
      ...row(
        ["Engel", "Destek", "Çevre", "Sonuç"],
        77.6, 15.2, 84.8, [0.8, -1, 1, -0.8],
      ),
    ],
  },
  {
    slug: "on-kart",
    name: "10 Kartlık Açılım",
    description: "Hayatın farklı yönlerini iki sırada inceleyen kapsamlı açılım.",
    aspect: 1.6,
    cardWidth: 14.5,
    tableWidth: 793,
    positions: [
      ...row(
        ["Geçmiş", "Şimdi", "Yakın Gelecek", "Çevre", "Engel"],
        25.8, 12.3, 87.7, [-0.8, 1, -0.8, 1, -0.8],
      ),
      ...row(
        ["Umutlar", "Korkular", "Tavsiye", "Beklenmedik Etki", "Sonuç"],
        74.2, 12.3, 87.7, [0.8, -1, 0.8, -1, 0.8],
      ),
    ],
  },
  {
    slug: "on-bir-kart",
    name: "11 Kartlık Açılım",
    description: "Ortadaki üç kartla ana konuyu geçmiş ve gelecek arasında okuyan açılım.",
    aspect: 1.05,
    cardWidth: 17.9,
    tableWidth: 644,
    positions: [
      ...row(
        ["Geçmiş", "Şimdi", "Yakın Gelecek", "Uzak Gelecek"],
        21, 15.2, 84.8, [-1, 1.4, -1.4, 1],
      ),
      ...row(
        ["Bilinçaltı", "Ana Konu", "Bilinçli Düşünce"],
        50, 26.8, 73.2, [1.2, -1, 1.2], 2,
      ),
      ...row(
        ["Engel", "Çevre", "Tavsiye", "Sonuç"],
        79, 15.2, 84.8, [1, -1.4, 1.4, -1], 1,
      ),
    ],
  },
  {
    slug: "on-iki-kart",
    name: "12 Kartlık Yıl Açılımı",
    description: "Önümüzdeki on iki ayın yol haritasını ay ay gösteren açılım.",
    aspect: 1.35,
    cardWidth: 13,
    positions: [
      ...row(
        ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran"],
        27, 10, 90, [-1, 1.5, -1, 1, -1.5, 1],
      ),
      ...row(
        ["Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],
        73, 10, 90, [1, -1.5, 1, -1, 1.5, -1],
      ),
    ],
  },
  {
    slug: "on-uc-kart",
    name: "13 Kartlık Açılım",
    description: "Hayatın tüm yönlerini ortadaki ana konu etrafında inceleyen kapsamlı açılım.",
    aspect: 1.5,
    cardWidth: 12,
    positions: [
      middle("Ana Konu", -25),
      ...row(
        ["Geçmiş", "Yakın Geçmiş", "Şimdi", "Yakın Gelecek", "Uzak Gelecek", "Bilinçaltı"],
        25, 10, 90, [-1, 1.5, -1, 1, -1.5, 1],
      ),
      ...row(
        ["Bilinçli Düşünce", "Engel", "Çevre", "Tavsiye", "Beklenmedik Etki", "Sonuç"],
        75, 10, 90, [1, -1.5, 1, -1, 1.5, -1],
      ),
    ],
  },
  {
    slug: "kelt-haci",
    name: "Kelt Haçı",
    description: "Bir durumu tüm yönleriyle inceleyen 10 kartlık derin açılım.",
    aspect: 1.05,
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
    slug: "at-nali",
    name: "At Nalı Açılımı",
    description: "Bir duruma yay şeklinde bakan, yedi kartlık klasik at nalı açılımı.",
    aspect: 1.3,
    positions: [
      { label: "Geçmiş", x: 12, y: 20, z: 1 },
      { label: "Şimdi", x: 20, y: 46, z: 2 },
      { label: "Gizli Etkiler", x: 34, y: 68, z: 3 },
      { label: "Sen ve Engeller", x: 50, y: 77, z: 4 },
      { label: "Çevrenin Etkisi", x: 66, y: 68, z: 3 },
      { label: "Tavsiye", x: 80, y: 46, z: 2 },
      { label: "Sonuç", x: 88, y: 20, z: 1 },
    ],
  },
  {
    slug: "joker",
    name: "Joker Açılımı",
    description: "Bir joker kartı ve yan yana dizilen on üç kartla yapılan açılım.",
    aspect: 3.6,
    cardWidth: 6.2,
    positions: [
      ...row(["Joker Kartı"], 27, 50, 50),
      ...row(
        Array.from({ length: 13 }, (_, i) => `${i + 1}. Kart`),
        73, 5, 95,
      ),
    ],
  },
];

export function getSpread(slug: string): Spread | undefined {
  return spreads.find((s) => s.slug === slug);
}