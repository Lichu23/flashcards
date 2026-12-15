"use client";

import { dueCards } from "@/lib/srs";
import type { Deck } from "@/lib/types";
import { NewDeckDialog } from "./new-deck-dialog";

function plural(count: number, word: string) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

export function DeckList({
  decks,
  onOpen,
}: {
  decks: Deck[];
  onOpen: (deckId: string) => void;
}) {
  return (
    <section aria-labelledby="decks-heading" className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 id="decks-heading" className="text-xl font-semibold text-balance">
          Your decks
        </h2>
        <NewDeckDialog onCreated={onOpen} />
      </div>

      {decks.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="font-medium">No decks yet</p>
          <p className="mt-1 text-sm text-subtle">
            Create your first deck, then add cards to start studying.
          </p>
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {decks.map((deck) => {
            const due = dueCards(deck).length;
            return (
              <li key={deck.id}>
                <button
                  type="button"
                  onClick={() => onOpen(deck.id)}
                  className="flex w-full flex-col gap-1 rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <span className="truncate text-lg font-semibold">{deck.name}</span>
                  <span className="text-sm text-subtle tabular-nums">
                    {plural(deck.cards.length, "card")}
                    {" · "}
                    {due > 0 ? `${due} due` : "all caught up"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
