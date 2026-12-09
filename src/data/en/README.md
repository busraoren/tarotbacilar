# İngilizce sürüm iskeleti

Türkçe veriyle aynı yapı: `src/data/en/tarot.ts`, `angel.ts`, `katina.ts` aynı `Card` tipini (bkz. `../types.ts`) dışa aktarır.
Slug'lar Türkçe sürümle aynı kalır; `name`, `keywords` ve anlam alanları çevrilir.
Sayfalar `/en/...` altında açıldığında `src/lib/seo.ts` içindeki `languages` alanına `en` eklenir (hreflang).
Şimdilik boştur.
