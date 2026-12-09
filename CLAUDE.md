@AGENTS.md

# İLKELER

- Site tamamen statik ve hafif olacak. Çalışma anında veritabanı yok. Kullanıcı hesabı, giriş, geçmiş açılım kaydı, takip yok. Tarayıcıda da (localStorage, çerez) kullanıcının açılımlarını saklama.
- Tek sunucu gerektiren parça yorumcu yorumu (yapay zekâ). Bu stateless olacak: istek gelir, yanıt akar, hiçbir şey kaydedilmez.
- Amaç: Google'da üst sıralara çıkmak (SEO), hızlı açılış, telefonda rahat kullanım.
- Kart verisi `src/data/` altındaki tipli dosyalardadır (`Card` tipi). Sayfalar buradan `generateStaticParams` ile statik üretilir. Prisma, Neon ve DATABASE_URL bağımlılığı geri getirilmez.

# PERSONALAR

- **Aysel**: 50 yaşında, kahve falı bakan, örgü öreren komşu abla. Sıcak, "gel kızım otur" diyen biri.
- **Feride**: 35 yaşında, hep kötü ilişkiler yaşamış, çok sigara içen kısık bir sesi var, çok filtresiz konuşur. Sert ama kartlara dürüst.
- **Francesco**: İtalyan, gay, çok kız arkadaşı olan sosyal kelebek, çok pozitif, Türkçesi kırık.
- Karakterler sevecen yazılsın, kimseyi aşağılamasın. Sadece düz (ters olmayan) kart okunur.
- Her yorumun altında "Yorumlar yapay zekâ ile üretilir ve eğlence amaçlıdır" notu bulunur.

# TASARIM YÖNÜ

- Parşömen hissi aynı kalır ama sahne "alaturka Mısır" olur: koyu kahve-siyah zemin, amber/altın ışıltı, kum rengi, yanık kırmızı kumaş.
- Motifler: dev ay, piramitler, deve kervanı silüeti, hiyeroglif bantlar ve sütunlar, Bastet kedi heykelleri, meşale ve mum alevi, papirüs kâğıdı.
- Tüm motifler orijinal SVG/CSS olarak çizilir. Referans fotoğraflar sadece atmosfer içindir, siteye konmaz.
- Tasarım taslağı: https://claude.ai/artifact/Bpj7xUXXH7G73yXtH87VQc

# KURALLAR

- Git commit mesajlarına Claude/Co-Authored-By satırı ekleme (.claude/settings.json attribution boş kalsın).
- Netlify büyük/küçük harfe duyarlıdır, dosya adlarını değiştirme.
