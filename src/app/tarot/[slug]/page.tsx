import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSpread, spreads } from "@/lib/spreads";
import SpreadTable from "@/components/SpreadTable";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return spreads.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const spread = getSpread(slug);
  if (!spread) return {};
  return {
    title: `${spread.name} - Ücretsiz Online Tarot`,
    description: spread.description,
  };
}

export default async function SpreadPage({ params }: Props) {
  const { slug } = await params;
  const spread = getSpread(slug);
  if (!spread) notFound();

  const cards = await prisma.card.findMany({
    where: { deck: "TAROT" },
    orderBy: { number: "asc" },
    select: { id: true, name: true, keywords: true, imageUrl: true },
  });

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-10">
      <h1 className="text-center text-4xl font-semibold text-ink sm:text-5xl">
        {spread.name}
      </h1>
      <p className="mx-auto mt-3 mb-8 max-w-xl text-center text-xl text-sepia">
        {spread.description}
      </p>
      <SpreadTable spread={spread} cards={cards} />
    </main>
  );
}