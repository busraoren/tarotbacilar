import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import { majorArcana } from "./data/major-arcana";

// Kart numarasına göre görsel dosya adları (public/cards/tarot içinde)
const majorImages = [
  "00-TheFool.jpg",
  "01-TheMagician.jpg",
  "02-TheHighPriestess.jpg",
  "03-TheEmpress.jpg",
  "04-TheEmperor.jpg",
  "05-TheHierophant.jpg",
  "06-TheLovers.jpg",
  "07-TheChariot.jpg",
  "08-Strength.jpg",
  "09-TheHermit.jpg",
  "10-WheelOfFortune.jpg",
  "11-Justice.jpg",
  "12-TheHangedMan.jpg",
  "13-Death.jpg",
  "14-Temperance.jpg",
  "15-TheDevil.jpg",
  "16-TheTower.jpg",
  "17-TheStar.jpg",
  "18-TheMoon.jpg",
  "19-TheSun.jpg",
  "20-Judgement.jpg",
  "21-TheWorld.jpg",
];

async function main() {
  for (const c of majorArcana) {
    const data = {
      ...c,
      deck: "TAROT" as const,
      suit: "Büyük Arkana",
      imageUrl: `/cards/tarot/${majorImages[c.number]}`,
    };
    await prisma.card.upsert({
      where: { deck_slug: { deck: data.deck, slug: data.slug } },
      update: data,
      create: data,
    });
  }
  const count = await prisma.card.count();
  console.log(`Seed tamamlandı. Toplam kart sayısı: ${count}`);
}

main()
  .catch((err) => {
    console.error("Seed hatası:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());