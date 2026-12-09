# Tarotbacılar: proje notları

Kullanıcıyla Türkçe konuş. Bütçe 0 TL: Netlify ücretsiz katman, Neon ücretsiz katman.

## Amaç
SEO odaklı, AdSense onayına hazır, Türkçe ve ileride İngilizce (EN butonu) bir Tarot, Melek ve Katina kartı sitesi.

## Teknoloji
- Next.js 16 (App Router, TypeScript, ağırlıklı SSG), Tailwind CSS 4 (renkler `src/app/globals.css` içindeki `@theme` bloğunda)
- Neon PostgreSQL, Prisma **7.10** (Prisma 8 / `prisma orm init` KULLANMA, bir kez karışıklık çıkardı)
- Prisma istemcisi `src/generated/prisma` içinde, `src/lib/prisma.ts` Neon adapter ile kullanıyor
- `@/*` takma adı `./src/*` yolunu gösterir (tsconfig.json). `app` klasörü `src/app` içinde
- Yapay zeka: Vercel AI SDK, Gemini veya DeepSeek (henüz eklenmedi)
- Hosting: Netlify

## Tasarım
Açık, sıcak parşömen teması (bej, bronz, kahve). Yazı tipi Cormorant Garamond. Marka adı: TAROTBACILAR.
Kart arkası: `public/cards/back.svg`. Kart ön yüzleri: `public/cards/tarot/` (78 Rider-Waite jpg, dosya adları `00-TheFool.jpg`, `Cups01.jpg`, `Wands14.jpg` gibi, adlara DOKUNMA, Netlify büyük/küçük harfe duyarlı).

## Veri modeli
`Card` (deck: TAROT | ANGEL | KATINA, slug, name, number, suit, imageUrl, keywords, meaningGeneral, meaningLove, meaningCareer) ve `CardTranslation` (lang bazlı çeviri).
Kart verisi `scripts/data/*.ts` içinde, `scripts/seeds.ts` ile yüklenir: `npx tsx scripts/seeds.ts`.
Numaralandırma: Büyük Arkana 0-21, Değnek 22-35, Kupa 36-49, Kılıç 50-63, Tılsım 64-77.

## Açılımlar
`src/lib/spreads.ts` tüm dizilimleri tutar (yüzde konumlar, rotasyon, z-index). `src/components/SpreadTable.tsx` masayı çizer. Sayfa: `src/app/tarot/[slug]/page.tsx` (`generateStaticParams`).
Kurallar: kartlar `crypto.getRandomValues` ile karışır (`src/lib/shuffle.ts`), kullanıcı kartları KENDİ seçer, kartlar masada organik durur (hafif eğim, ortadaki kartlar komşularına biner). Yalnızca DÜZ okuma, ters kart yok. Boş yuvalar kart arkası olarak görünür, üzerinde yazı olmaz.
Dizilimler: tek kart, 3 - 13 kart, Kelt Haçı, At Nalı, Joker (1 joker + 13 kart yan yana).

## İş modeli ve plan
1. Kart anlamları ayrı statik sayfalarda (Tarot 78 kart + genel liste; Melek ve Katina daha kısa). Seçim sayfası sade kalır.
2. "Aysel/Feride/Francesco'ya Yorumlat" butonu kullanıcıyı AYRI bir yorum sayfasına götürür. Ödüllü reklam (AdSense Rewarded) sonrası AI yorumu streaming ile yazılır. Günlük limit yok.
3. 3 persona: Aysel (sıcak komşu abla), Feride (filtresiz ama dürüst), Francesco (neşeli, kırık Türkçe). Çizimli SVG portreler, yorum "masadaki kişinin sözleri" gibi görünür. Yorumda yalnızca düz kart okuması kullanılır.
4. Sesli dinleme: tarayıcının Web Speech API'si (token harcamaz), metin cümle cümle okutulur.
5. EN dil desteği: `/en/...` adresleri, hreflang, `CardTranslation`.
6. AdSense için: Gizlilik, İletişim, Hakkımızda sayfaları ve yeterli uzunlukta içerik gerekecek.

## Durum
- Bitti: kurulum, Neon bağlantısı, tema, Header, ana sayfa iskeleti, açılım verileri ve masa, kart arkası, 22 Büyük Arkana + Kupa verisi (seed durumunu kontrol et), GitHub deposu (busraoren/tarotbacilar).
- Sıradaki: `package.json`'a `"postinstall": "prisma generate"` ekle (Netlify için), menüyü var olan sayfalara bağla, GitHub'a gönder, Netlify'da bağla ve `DATABASE_URL` ortam değişkenini ekle. Sonra Kılıç, Tılsım, Değnek verileri, kart sayfaları, persona sayfası, AI ve reklam.
- Kullanıcı yeni başlayan biri: her değişiklikten sonra ne yaptığını kısaca anlat, büyük değişikliklerden önce commit öner.
- `.env` dosyasını asla commit etme, içeriğini gösterme.

