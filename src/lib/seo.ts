import type { Metadata } from "next";
import { SITE, absoluteUrl } from "./site";

export const DEFAULT_OG_IMAGE = "/og-default.png";

type MetaInput = {
  /** "| Tarotbacılar" şablonu layout'tan eklenir */
  title: string;
  description: string;
  path: string;
  /** Site köküne göre görsel yolu. Verilmezse varsayılan OG görseli */
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
};

/** Her sayfa için canonical, Open Graph, Twitter ve hreflang hazırlığını tek yerde üretir. */
export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  type = "website",
}: MetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = `${title} | ${SITE.name}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      // EN sürüm açıldığında: en: absoluteUrl(`/en${path}`)
      languages: { tr: url, "x-default": url },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE.name,
      locale: SITE.locale,
      type,
      images: [{ url: absoluteUrl(image), alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl(image)],
    },
  };
}
