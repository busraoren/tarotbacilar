import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";

/** Rehber ve kurumsal metin sayfaları için ortak iskelet. */
export default function DocPage({
  title,
  path,
  crumb,
  lead,
  children,
}: {
  title: string;
  path: string;
  crumb: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    <main id="icerik" className="mx-auto w-full max-w-3xl px-5 py-8 md:px-8 md:py-12">
      <Breadcrumbs items={[{ name: crumb, href: path }]} />
      <h1 className="font-display text-3xl font-bold leading-tight text-gold-400 md:text-4xl">{title}</h1>
      {lead && <p className="mt-4 text-xl leading-relaxed text-sand-200">{lead}</p>}
      <div className="mt-8 space-y-5 text-lg leading-relaxed text-sand-200 [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-gold-400 [&_li]:ml-6 [&_li]:list-disc [&_li]:pl-1">
        {children}
      </div>
    </main>
  );
}
