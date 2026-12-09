import type { Card, DeckType } from "./types";
import { tarotCards } from "./tarot";
import { angelCards } from "./angel";
import { katinaCards } from "./katina";

export type { Arcana, Card, CardDetail, DeckType, SpreadContent, SpreadTopic } from "./types";
export { tarotCards, angelCards, katinaCards };

const decks: Record<DeckType, Card[]> = {
  TAROT: tarotCards,
  ANGEL: angelCards,
  KATINA: katinaCards,
};

export function getDeck(deck: DeckType): Card[] {
  return decks[deck];
}

export function getCard(deck: DeckType, slug: string): Card | undefined {
  return decks[deck].find((c) => c.slug === slug);
}

/** Destedeki önceki ve sonraki kart (uçlarda başa/sona sarar değil, null döner) */
export function getNeighbors(card: Card): { prev: Card | null; next: Card | null } {
  const list = decks[card.deck];
  const i = list.findIndex((c) => c.slug === card.slug);
  return { prev: list[i - 1] ?? null, next: list[i + 1] ?? null };
}

/** İlgili kartlar: aynı takımdan komşular ve diğer takımlardaki aynı sıradaki kartlar */
export function getRelated(card: Card, limit = 4): Card[] {
  const list = decks[card.deck];
  const i = list.findIndex((c) => c.slug === card.slug);
  const sameRank =
    card.suit === "Büyük Arkana" || card.suit === "Melek"
      ? []
      : list.filter((c) => c.number === card.number && c.suit !== card.suit);
  const near = [list[i + 2], list[i - 2], list[i + 3], list[i - 3]].filter(
    (c): c is Card => Boolean(c),
  );
  const seen = new Set([card.slug]);
  const out: Card[] = [];
  for (const c of [...sameRank, ...near]) {
    if (!seen.has(c.slug)) {
      seen.add(c.slug);
      out.push(c);
    }
    if (out.length >= limit) break;
  }
  return out;
}

export const deckPath: Record<DeckType, string> = {
  TAROT: "/tarot/kartlar",
  ANGEL: "/melek/kartlar",
  KATINA: "/katina/kartlar",
};

export function cardPath(card: Card): string {
  return `${deckPath[card.deck]}/${card.slug}`;
}
