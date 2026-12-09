# Tarotbacılar: proje notları

Kullanıcıyla Türkçe konuş. Bütçe 0 TL: Netlify ücretsiz katman.

## Amaç
SEO odaklı (Google'da üst sıralar), hızlı açılan, telefonda rahat, AdSense onayına hazır, Türkçe ve ileride İngilizce bir Tarot, Melek ve Katina kartı sitesi.

## İlkeler
- Site tamamen statik ve hafif. Çalışma anında veritabanı yok. Kullanıcı hesabı, giriş, geçmiş açılım kaydı, takip yok. Tarayıcıda da (localStorage, çerez) kullanıcının açılımları saklanmaz.
- Sunucu gerektiren tek parça yorumcu yorumu (yapay zekâ): stateless, istek gelir, yanıt akar, hiçbir şey kaydedilmez. (Henüz eklenmedi.)
- Yalnızca `SpreadTable` ve gerçekten etkileşimli parçalar `"use client"` olur.

## Teknoloji
- Next.js 16 (App Router, TypeScript, tamamen SSG), Tailwind CSS 4 (renkler ve fontlar `src/app/globals.css` içindeki `@theme` bloğunda)
- Veritabanı YOK. Kart verisi `src/data/` içinde tipli TypeScript dosyaları
- `@/*` takma adı `./src/*` yolunu gösterir. Fontlar `next/font` (Cinzel + Cormorant Garamond)
- Hosting: Netlify. Canlı adres `NEXT_PUBLIC_SITE_URL` ortam değişkeniyle verilir (yoksa `src/lib/site.ts` içindeki varsayılan kullanılır). Build için hiçbir gizli değişken gerekmez.

## Veri
- Tek tipli kaynak: `src/data/types.ts` (`Card`: deck TAROT | ANGEL | KATINA, slug, name, number, suit, keywords, meaningGeneral, meaningLove, meaningCareer, imageUrl).
- Ham içerik `src/data/raw/` (Büyük Arkana, dört Küçük Arkana takımı, melek, katina); `tarot.ts`, `angel.ts`, `katina.ts` bunları birleştirir, `index.ts` yardımcıları (getCard, getNeighbors, getRelated, cardPath) verir.
- Açılım yazıları `src/data/spread-content.ts`, açılım dizilimleri `src/lib/spreads.ts`.
- İngilizce sürüm için iskelet: `src/data/en/`.
- Görseller: `public/cards/tarot/` (78 Rider-Waite jpg, `00-TheFool.jpg`, `Cups01.jpg` gibi, adlara DOKUNMA, Netlify büyük/küçük harfe duyarlı). Kart arkası `public/cards/back.svg`.

## Sayfalar
`/`, `/tarot`, `/tarot/[slug]` (15 açılım), `/tarot/kartlar`, `/tarot/kartlar/[slug]` (78), `/melek`, `/melek/kartlar/[slug]` (22), `/katina`, `/katina/kartlar/[slug]` (52), `/tarot-nedir`, `/nasil-calisir`, `/kelt-haci-nasil-okunur`, `/hakkimizda`, `/iletisim`, `/gizlilik`, `/cerez-politikasi`, `sitemap.xml`, `robots.txt`.
SEO yardımcıları: `src/lib/seo.ts` (`buildMetadata`), `src/components/JsonLd.tsx`, `Breadcrumbs.tsx`.

## Tasarım
Alaturka Mısır teması (bkz. CLAUDE.md). Orijinal SVG çizimler `src/components/egypt/artwork.ts` içinde. Telefonda (768px altı) hamburger menü (`<details>`, JS yok) ve alt sekme çubuğu.

## Açılımlar
`src/components/SpreadTable.tsx` masayı çizer. Kartlar `crypto.getRandomValues` ile karışır (`src/lib/shuffle.ts`), kullanıcı kartları KENDİ seçer. Yalnızca DÜZ okuma, ters kart yok.

## Plan
1. Persona yorum sayfası: ödüllü reklam sonrası AI yorumu, streaming, kayıt yok.
2. Sesli dinleme: Web Speech API.
3. EN dil desteği: `/en/...`, hreflang (`buildMetadata` içinde hazır).
4. AdSense başvurusu: gerçek iletişim adresi ve alan adı gerekir.

## Notlar
- Kullanıcı yeni başlayan biri: her değişiklikten sonra ne yaptığını kısaca anlat, büyük değişikliklerden önce commit öner.
- `.env` dosyasını asla commit etme, içeriğini gösterme.
