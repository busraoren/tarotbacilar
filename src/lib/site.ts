/** Sitenin temel bilgileri. Canlı adres NEXT_PUBLIC_SITE_URL ile verilir, yoksa varsayılan kullanılır. */
export const SITE = {
  name: "Tarotbacılar",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://tarotbacilar.com").replace(/\/$/, ""),
  locale: "tr_TR",
  lang: "tr",
  tagline: "Online Tarot, Melek ve Katina Falı",
  description:
    "Ücretsiz online tarot falı, melek kartları mesajı ve katina falı. Üyelik yok: kartlarını kendin seç, anlamlarını hemen oku.",
  email: "iletisim@tarotbacilar.com",
  /** Sitemap ve JSON-LD tarihleri için sabit yayın tarihi */
  published: "2026-12-10",
};

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
