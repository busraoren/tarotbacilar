// Kart görsellerinden küçük WebP üretir. Elle çalıştırılır, sonuç commit edilir (çalışma zamanında dönüşüm yok).
//   npm run optimize:images
// Kaynak: public/cards/tarot/*.jpg (değiştirilmez). Çıktı: thumb-160/ + thumb/ (liste, 160 ve 240px srcset) ve webp/ (kart sayfası, 300px).
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";

const dir = "public/cards/tarot";
const outputs = [
  { folder: "thumb-160", width: 160, quality: 60 },
  { folder: "thumb", width: 240, quality: 60 },
  { folder: "webp", width: 300, quality: 78 },
];

const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg"));
for (const o of outputs) await mkdir(path.join(dir, o.folder), { recursive: true });

for (const f of files) {
  for (const o of outputs) {
    await sharp(path.join(dir, f))
      .resize({ width: o.width, withoutEnlargement: true })
      .webp({ quality: o.quality, effort: 6 })
      .toFile(path.join(dir, o.folder, f.replace(/\.jpg$/, ".webp")));
  }
}
console.log(`${files.length} görsel işlendi`);
