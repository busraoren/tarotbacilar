import Link from "next/link";
import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Çerez Politikası",
  description:
    "Tarotbacılar çerez politikası: site şu anda kendi çerezlerini kullanmaz. Reklam etkinleştirildiğinde değişecek noktaları öğren.",
  path: "/cerez-politikasi",
});

export default function Page() {
  return (
    <DocPage title="Çerez Politikası" path="/cerez-politikasi" crumb="Çerez Politikası">
      <p>
        Çerez, bir sitenin tarayıcına bıraktığı küçük bir metin dosyasıdır. Tarotbacılar kendi işlevleri için çerez
        kullanmaz; hesap ya da oturum bilgisi tutmadığımız için buna gerek duymayız.
      </p>
      <h2>Reklam çerezleri</h2>
      <p>
        Reklam hizmeti etkinleştirildiğinde, reklam ortakları (ör. Google) reklamları göstermek, sınırlamak ve ölçmek için
        çerez ya da benzer teknolojiler kullanabilir. Bu çerezleri tarayıcı ayarlarından silebilir ya da engelleyebilirsin.
        Reklamlar açıldığında bu sayfada kullanılan çerezleri ve onay seçeneğini ayrıntılı olarak belirteceğiz.
      </p>
      <h2>Daha fazla bilgi</h2>
      <p>
        Verilerinin nasıl işlendiği için <Link href="/gizlilik">gizlilik politikasına</Link> bak. Sorular için{" "}
        <Link href="/iletisim">iletişim</Link> sayfasını kullanabilirsin.
      </p>
    </DocPage>
  );
}
