import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { katinaCards, getCard } from "@/data";
import CardPage, { cardMetadata } from "@/components/CardPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return katinaCards.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = getCard("KATINA", slug);
  return card ? cardMetadata(card) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const card = getCard("KATINA", slug);
  if (!card) notFound();
  return <CardPage card={card} />;
}
