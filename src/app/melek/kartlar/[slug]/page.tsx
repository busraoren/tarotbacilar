import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { angelCards, getCard } from "@/data";
import CardPage, { cardMetadata } from "@/components/CardPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return angelCards.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = getCard("ANGEL", slug);
  return card ? cardMetadata(card) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const card = getCard("ANGEL", slug);
  if (!card) notFound();
  return <CardPage card={card} />;
}
