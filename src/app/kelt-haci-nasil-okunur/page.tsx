import Link from "next/link";
import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Kelt Haçı Nasıl Okunur? 10 Pozisyonun Anlamı",
  description:
    "Kelt Haçı açılımı nasıl okunur? On pozisyonun sırası, haç ve asa sütununun anlamı, kartları birleştirerek yorumlama adımları.",
  path: "/kelt-haci-nasil-okunur",
});

export default function Page() {
  return (
    <DocPage
      title="Kelt Haçı Nasıl Okunur?"
      path="/kelt-haci-nasil-okunur"
      crumb="Kelt Haçı Nasıl Okunur?"
      lead="Kelt Haçı, on kartla bir durumu çok yönlü inceleyen klasik bir açılımdır. Önce haçı, sonra sütunu okuyup ikisini birleştirmek en sağlıklı yoldur."
    >
      <h2>Düzenin iki parçası</h2>
      <p>
        Açılımın sol tarafında altı kartlık bir <strong>haç</strong>, sağ tarafında dört kartlık bir{" "}
        <strong>sütun</strong> bulunur. Haç sorunun kendisini ve etrafını, sütun ise sorunun senin içinde nasıl
        yankılandığını ve nereye gidebileceğini gösterir.
      </p>

      <h2>Haç: ilk altı kart</h2>
      <ul>
        <li><strong>1. Mevcut durum:</strong> Sorunun merkezi. Bu kartı diğerlerinin anahtarı gibi düşün.</li>
        <li><strong>2. Engel ya da meydan okuma:</strong> Birinci kartın üstüne yatay konur; yolundaki sürtünmeyi gösterir.</li>
        <li><strong>3. Kök neden:</strong> Durumun altında yatan, çoğu zaman farkında olmadığın temel.</li>
        <li><strong>4. Yakın geçmiş:</strong> Seni bu noktaya getiren yakın olaylar.</li>
        <li><strong>5. Bilinçli hedef:</strong> Neyi istediğini düşündüğün; ulaşmak istediğin en iyi sonuç.</li>
        <li><strong>6. Yakın gelecek:</strong> Önündeki kısa vadeli gelişme.</li>
      </ul>

      <h2>Sütun: son dört kart</h2>
      <ul>
        <li><strong>7. Sen:</strong> Duruma bakışın ve tutumun.</li>
        <li><strong>8. Çevre:</strong> Çevrendeki insanlar ve koşulların etkisi.</li>
        <li><strong>9. Umutlar ve korkular:</strong> İçindeki beklenti ve kaygının karışımı.</li>
        <li><strong>10. Sonuç:</strong> Gidişat böyle sürerse varabileceğin nokta.</li>
      </ul>

      <h2>Kartları birleştirerek oku</h2>
      <p>
        Önce ilk iki karta bak: durumun kendisi ve ona karşı duran güç. Sonra üçüncü ve beşinci kartı karşılaştır; kök neden
        ile hedef çatışıyor mu, uyumlu mu? Yakın geçmiş ile yakın geleceğin aynı yönde mi aktığını kontrol et. Son olarak
        yedinci ve dokuzuncu karttaki iç sesine, onuncu kartta ise sonucun bir kesinlik değil bir ihtimal olduğuna dikkat et.
      </p>
      <p>
        Çok sayıda Büyük Arkana kartı çıkması, konunun senin için önemli olduğuna; çok sayıda aynı takım kartı çıkması ise o
        takımın alanının (duygu, iş, zihin, enerji) öne çıktığına işaret edebilir. Yorumlar eğlence ve kişisel farkındalık
        amaçlıdır.
      </p>
      <p>
        Hazırsan <Link href="/tarot/kelt-haci">Kelt Haçı açılımını şimdi çek</Link>, çıkan kartların anlamlarını{" "}
        <Link href="/tarot/kartlar">kart rehberinde</Link> oku.
      </p>
    </DocPage>
  );
}
