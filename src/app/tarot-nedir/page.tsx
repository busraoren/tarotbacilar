import Link from "next/link";
import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tarot Nedir? Tarot Kartlarına Başlangıç Rehberi",
  description:
    "Tarot nedir, 78 kartlık deste nasıl düzenlenir, Büyük ve Küçük Arkana ne anlatır? Tarota yeni başlayanlar için sade bir rehber.",
  path: "/tarot-nedir",
});

export default function Page() {
  return (
    <DocPage
      title="Tarot Nedir?"
      path="/tarot-nedir"
      crumb="Tarot Nedir?"
      lead="Tarot, 78 resimli karttan oluşan bir destedir. Kartlar bugün daha çok kendini düşünmek, bir soruya farklı açılardan bakmak ve içinden geçenleri fark etmek için kullanılır."
    >
      <p>
        Tarotun kökeni 15. yüzyıl İtalya’sında oynanan bir kart oyununa uzanır. Zamanla bu resimli kartlar sembol dili
        zengin bir araca dönüştü. Bugün en yaygın kullanılan deste, 20. yüzyılın başında basılan Rider-Waite destesidir ve
        bu sitedeki kartlar da o düzene göre anlatılır.
      </p>

      <h2>Destenin yapısı</h2>
      <p>
        Deste iki bölüme ayrılır. <strong>Büyük Arkana</strong> 22 karttır: Deli’den Dünya’ya uzanan, hayatın büyük
        dönemeçlerini ve derslerini anlatan bir yolculuktur. <strong>Küçük Arkana</strong> 56 karttır ve dört takıma bölünür:
        Kupa (duygular), Değnek (tutku ve girişim), Kılıç (zihin ve kararlar), Tılsım (iş, emek ve maddi dünya). Her takımda
        As’tan 10’a kadar sayı kartları ile Prens, Şövalye, Kraliçe ve Kral kartları bulunur.
      </p>

      <h2>Tarot gelecek mi söyler?</h2>
      <p>
        Tarotu kesin bir kehanet aracı olarak görmek gerekmez. Birçok kişi için kartlar, bir durumu dışarıdan görmeye
        yarayan bir ayna gibidir. Çektiğin kart sana bir soru sorar: bu sembol hayatında neye denk geliyor? Bu yüzden
        yorumlar eğlence ve kişisel farkındalık amaçlıdır; sağlık, hukuk ya da para kararlarında profesyonel destek
        yerine geçmez.
      </p>

      <h2>Nereden başlamalı?</h2>
      <ul>
        <li>Önce tek kartla başla: <Link href="/tarot/tek-kart">tek kart açılımıyla</Link> günün mesajını çek.</li>
        <li>Çıkan kartın anlamını <Link href="/tarot/kartlar">78 kartlık rehberde</Link> oku.</li>
        <li>Alıştıktan sonra <Link href="/tarot/uc-kart">üç kart</Link> ve <Link href="/tarot/kelt-haci">Kelt Haçı</Link> gibi açılımlara geç.</li>
      </ul>
      <p>
        Adım adım nasıl ilerlediğini merak edersen <Link href="/nasil-calisir">nasıl çalışır?</Link> sayfasına bak.
      </p>
    </DocPage>
  );
}
