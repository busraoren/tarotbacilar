// Kart görsellerinden AVIF + WebP üretir (build öncesi elle çalıştırılır, çıktı commit edilir).
//   npm run optimize:images
// Kaynak: public/cards/tarot/*.jpg (300x527, DEĞİŞTİRİLMEZ). Kaynak 300px olduğu için en büyük çıktı 300w'dir.
// Çıktı: public/cards/tarot/opt/<ad>.<genişlik>.<içerik-hash>.<avif|webp> + src/data/card-images.json
// Dosya adındaki hash içeriğe bağlıdır; görsel değişirse adı da değişir, böylece uzun önbellek güvenlidir.
import sharp from "sharp";
import { createHash } from "node:crypto";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const src = "public/cards/tarot";
const out = path.join(src, "opt");
const widths = [160, 300];
const formats = [
  { ext: "avif", opts: (s) => s.avif({ quality: 50, effort: 6 }) },
  { ext: "webp", opts: (s) => s.webp({ quality: 72, effort: 6 }) },
];

await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });

const manifest = {};
const files = (await readdir(src)).filter((f) => f.endsWith(".jpg")).sort();
for (const f of files) {
  const base = f.replace(/\.jpg$/, "");
  const entry = { w: {} };
  for (const w of widths) {
    entry.w[w] = {};
    for (const fmt of formats) {
      const buf = await fmt.opts(sharp(path.join(src, f)).resize({ width: w, withoutEnlargement: true })).toBuffer();
      const hash = createHash("sha1").update(buf).digest("hex").slice(0, 8);
      const name = `${base}.${w}.${hash}.${fmt.ext}`;
      await writeFile(path.join(out, name), buf);
      entry.w[w][fmt.ext] = name;
    }
  }
  const blur = await sharp(path.join(src, f)).resize({ width: 20 }).blur(1).webp({ quality: 35 }).toBuffer();
  entry.blur = `data:image/webp;base64,${blur.toString("base64")}`;
  manifest[base] = entry;
}
await writeFile("src/data/card-images.json", JSON.stringify(manifest));
console.log(`${files.length} görsel, ${widths.length * formats.length} varyant/görsel`);
