import Link from "next/link";
import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Online Tarot Nasıl Çalışır? Kart Çekme Rehberi",
  description:
    "Tarotbacılar'da ücretsiz tarot nasıl açılır? Açılımını seç, kartları karıştır, kartlarını kendin çek ve anlamlarını oku. Üyelik gerekmez.",
  path: "/nasil-calisir",
});

export default function Page() {
  return (
    <DocPage
      title="Online Tarot Nasıl Çalışır?"
      path="/nasil-calisir"
      crumb="Nasıl Çalışır?"
      lead="Dört kısa adımda kartlarını çekebilirsin. Üyelik, giriş ya da kayıt yok; açtığın açılım hiçbir yerde saklanmaz."
    >
      <h2>1. Açılımını seç</h2>
      <p>
        Açılım, kartların masaya dizilme biçimidir ve her pozisyon farklı bir soruya karşılık gelir. Hızlı bir cevap için
        <Link href="/tarot/tek-kart"> tek kart</Link>, bir sürecin akışı için <Link href="/tarot/uc-kart">üç kart</Link>,
        derin bir inceleme için <Link href="/tarot/kelt-haci">Kelt Haçı</Link> uygun olur. Hepsi{" "}
        <Link href="/tarot">açılımlar sayfasında</Link> konularına göre listelenir.
      </p>

      <h2>2. Kartları karıştır</h2>
      <p>
        Karıştır düğmesine bastığında deste tarayıcında rastgele sıralanır. Karıştırma, cihazının güvenli rastgele sayı
        üretecini kullanır. Karıştırırken sorunu bir cümleyle düşünmek, okumayı daha net hale getirir.
      </p>

      <h2>3. Kartlarını kendin seç</h2>
      <p>
        Deste masaya yayılır ve seni çağıran kartlara dokunursun. Seçtiğin her kart sırayla bir pozisyona yerleşir. Tüm
        kartlar seçilince tek tek ya da hepsini birden çevirebilirsin.
      </p>

      <h2>4. Anlamı oku</h2>
      <p>
        Çıkan her kartın anlamı <Link href="/tarot/kartlar">kart rehberinde</Link> genel, aşk ve kariyer başlıklarıyla
        yazılıdır. Kartı pozisyonuyla birlikte düşün: aynı kart geçmişte ve gelecekte farklı şeyler söyler.
      </p>

      <h2>Yorumcu yorumu</h2>
      <p>
        Kartların anlamı herkese ücretsizdir. İstersen Aysel, Feride ya da Francesco kartlarını sana özel yorumlar; bu
        yorumlar yapay zekâ ile üretilir, kaydedilmez ve eğlence amaçlıdır.
      </p>

      <h2>Gizlilik</h2>
      <p>
        Açtığın açılımlar tarayıcında da çerezlerde de saklanmaz; sayfayı yenilediğinde sıfırlanır. Ayrıntılar için{" "}
        <Link href="/gizlilik">gizlilik sayfasına</Link> bakabilirsin.
      </p>
    </DocPage>
  );
}
