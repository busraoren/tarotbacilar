import Link from "next/link";
import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Hakkımızda",
  description:
    "Tarotbacılar, üyeliksiz ve ücretsiz online tarot, melek kartı ve katina falı sunan eğlence amaçlı bir sitedir. Ne yaptığımızı ve nasıl çalıştığımızı öğren.",
  path: "/hakkimizda",
});

export default function Page() {
  return (
    <DocPage title="Hakkımızda" path="/hakkimizda" crumb="Hakkımızda">
      <p>
        Tarotbacılar, tarot, melek kartları ve katina falını herkesin kolayca denemesi için hazırlanmış, ücretsiz ve
        üyeliksiz bir sitedir. Amacımız hızlı açılan, telefonda rahat kullanılan ve kartların anlamını sade bir dille
        anlatan bir yer olmak.
      </p>
      <h2>Neleri farklı yapıyoruz?</h2>
      <ul>
        <li>Üyelik, giriş ve kayıt yok. Açtığın açılımlar saklanmaz.</li>
        <li>Kartları sen seçersin; deste her seferinde güvenli rastgele sayılarla karışır.</li>
        <li>78 tarot kartının, 22 melek kartının ve 52 katina kartının tek tek anlam sayfası var.</li>
      </ul>
      <h2>Yorumcular</h2>
      <p>
        Aysel, Feride ve Francesco kurgusal karakterlerdir. Yorumları yapay zekâ ile üretilir ve eğlence amaçlıdır; gerçek
        bir kişinin görüşü değildir.
      </p>
      <h2>Önemli not</h2>
      <p>
        Sitedeki hiçbir içerik tıbbi, hukuki ya da finansal tavsiye değildir ve geleceği kesin olarak bildirmez. Tarotu bir
        düşünme ve eğlence aracı olarak kullanmanı öneririz. Bize <Link href="/iletisim">iletişim sayfasından</Link>{" "}
        ulaşabilirsin.
      </p>
    </DocPage>
  );
}
