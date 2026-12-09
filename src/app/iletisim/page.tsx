import type { Metadata } from "next";
import DocPage from "@/components/DocPage";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "İletişim",
  description: "Tarotbacılar ile iletişime geç: öneri, düzeltme ve işbirliği için e-posta adresimiz.",
  path: "/iletisim",
});

export default function Page() {
  return (
    <DocPage title="İletişim" path="/iletisim" crumb="İletişim">
      <p>Öneri, içerik düzeltmesi, hata bildirimi ya da işbirliği için bize e-posta ile yazabilirsin.</p>
      <p>
        E-posta:{" "}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      </p>
      <p>
        Mesajlarına genellikle birkaç iş günü içinde dönüyoruz. Lütfen e-postana kişisel bilgi dışında ihtiyacımız olmayan
        ayrıntıları (kimlik, ödeme bilgisi vb.) ekleme.
      </p>
    </DocPage>
  );
}
