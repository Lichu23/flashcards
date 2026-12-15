import type { Card, Deck } from "./types";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Days to wait after answering correctly from each box. */
const INTERVAL_DAYS = [1, 3, 7, 14, 30, 60] as const;
export const MAX_BOX = INTERVAL_DAYS.length - 1;

export function review(card: Card, good: boolean, now: number): Card {
  if (!good) return { ...card, box: 0, dueAt: now };
  const box = Math.min(card.box + 1, MAX_BOX);
  return { ...card, box, dueAt: now + INTERVAL_DAYS[card.box] * DAY_MS };
}

export function dueCards(deck: Deck, now = Date.now()): Card[] {
  return deck.cards.filter((card) => card.dueAt <= now);
}
