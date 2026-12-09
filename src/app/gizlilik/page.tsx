import Link from "next/link";
import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Gizlilik Politikası",
  description:
    "Tarotbacılar gizlilik politikası: hesap yok, açılım kaydı yok, takip yok. Hangi verilerin işlendiğini ve yapay zekâ yorumlarının nasıl çalıştığını öğren.",
  path: "/gizlilik",
});

export default function Page() {
  return (
    <DocPage
      title="Gizlilik Politikası"
      path="/gizlilik"
      crumb="Gizlilik"
      lead="Kısaca: seni tanımıyoruz, tanımak da istemiyoruz. Hesap, giriş, açılım geçmişi ve takip yok."
    >
      <h2>Topladığımız veriler</h2>
      <p>
        Sitemiz kullanıcı hesabı istemez ve açtığın açılımları sunucuda ya da tarayıcında (yerel depolama, çerez) saklamaz.
        Kartları karıştırma ve çekme işlemi tamamen tarayıcında gerçekleşir ve sayfayı yenilediğinde sıfırlanır.
      </p>
      <h2>Yapay zekâ yorumları</h2>
      <p>
        Bir yorumcudan yorum istediğinde, çektiğin kartların adları ve pozisyonları yorumun üretilmesi için bir yapay zekâ
        hizmetine gönderilir ve yanıt sana akıtılır. Bu istek kaydedilmez; hesabınla ya da kimliğinle ilişkilendirilmez.
        Sorunu yazarken kişisel bilgi paylaşmamanı öneririz. Yorumlar yapay zekâ ile üretilir ve eğlence amaçlıdır.
      </p>
      <h2>Sunucu kayıtları ve barındırma</h2>
      <p>
        Barındırma sağlayıcımız, güvenlik ve hata ayıklama için standart sunucu kayıtları (IP adresi, tarayıcı türü, istenen
        sayfa) tutabilir. Bu kayıtlar kullanıcı profili çıkarmak için kullanılmaz.
      </p>
      <h2>Reklamlar ve çerezler</h2>
      <p>
        Siteyi ücretsiz tutmak için reklam gösterilebilir. Reklam hizmeti (ör. Google AdSense) etkinleştirildiğinde reklam
        ortakları çerez kullanabilir ve ilgi alanına göre reklam gösterebilir. Bu durumda onay seçeneği sunulur ve bu sayfa
        ile <Link href="/cerez-politikasi">çerez politikası</Link> güncellenir.
      </p>
      <h2>Haklar ve iletişim</h2>
      <p>
        Verilerinle ilgili soruların için <Link href="/iletisim">iletişim</Link> sayfasından bize ulaşabilirsin. Sitemiz
        yetişkinlere yöneliktir; 13 yaşın altındaki çocuklardan bilerek veri toplamayız.
      </p>
    </DocPage>
  );
}
