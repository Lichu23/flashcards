import { review } from "./srs";
import type { Card, Deck, State } from "./types";

const KEY = "flashcards:v1";
export const MAX_NAME = 60;
export const MAX_TEXT = 500;

/** Snapshot used on the server and during hydration. */
const SERVER_STATE: State = { version: 1, decks: [] };

let state: State | null = null;
const listeners = new Set<() => void>();

function isCard(value: unknown): value is Card {
  if (typeof value !== "object" || value === null) return false;
  const c = value as Record<string, unknown>;
  return (
    typeof c.id === "string" &&
    typeof c.front === "string" &&
    typeof c.back === "string" &&
    typeof c.box === "number" &&
    typeof c.dueAt === "number"
  );
}

function isDeck(value: unknown): value is Deck {
  if (typeof value !== "object" || value === null) return false;
  const d = value as Record<string, unknown>;
  return (
    typeof d.id === "string" &&
    typeof d.name === "string" &&
    Array.isArray(d.cards) &&
    d.cards.every(isCard)
  );
}

/** Never trust stored data: keep only entries that match the schema. */
function parse(raw: string | null): State {
  if (!raw) return { version: 1, decks: [] };
  try {
    const data: unknown = JSON.parse(raw);
    if (typeof data === "object" && data !== null) {
      const decks = (data as { decks?: unknown }).decks;
      if (Array.isArray(decks)) return { version: 1, decks: decks.filter(isDeck) };
    }
  } catch {
    // Corrupt data falls through to an empty state.
  }
  return { version: 1, decks: [] };
}

function load(): State {
  if (state === null) state = parse(window.localStorage.getItem(KEY));
  return state;
}

function commit(next: State) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage may be full or blocked; the in-memory state still works.
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      state = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const getSnapshot = load;
export const getServerSnapshot = () => SERVER_STATE;
export const isServerSnapshot = (value: State) => value === SERVER_STATE;

function updateDeck(deckId: string, change: (deck: Deck) => Deck) {
  const current = load();
  commit({
    ...current,
    decks: current.decks.map((deck) => (deck.id === deckId ? change(deck) : deck)),
  });
}

export function addDeck(name: string): string {
  const id = crypto.randomUUID();
  const current = load();
  commit({
    ...current,
    decks: [...current.decks, { id, name: name.trim().slice(0, MAX_NAME), cards: [] }],
  });
  return id;
}

export function deleteDeck(deckId: string) {
  const current = load();
  commit({ ...current, decks: current.decks.filter((deck) => deck.id !== deckId) });
}

export function addCard(deckId: string, front: string, back: string) {
  const card: Card = {
    id: crypto.randomUUID(),
    front: front.trim().slice(0, MAX_TEXT),
    back: back.trim().slice(0, MAX_TEXT),
    box: 0,
    dueAt: Date.now(),
  };
  updateDeck(deckId, (deck) => ({ ...deck, cards: [...deck.cards, card] }));
}

export function deleteCard(deckId: string, cardId: string) {
  updateDeck(deckId, (deck) => ({
    ...deck,
    cards: deck.cards.filter((card) => card.id !== cardId),
  }));
}

export function reviewCard(deckId: string, cardId: string, good: boolean) {
  const now = Date.now();
  updateDeck(deckId, (deck) => ({
    ...deck,
    cards: deck.cards.map((card) => (card.id === cardId ? review(card, good, now) : card)),
  }));
}
