"use client";

import { useState } from "react";
import { dueCards } from "@/lib/srs";
import { deleteCard, deleteDeck } from "@/lib/store";
import type { Deck } from "@/lib/types";
import { NewCardDialog } from "./new-card-dialog";
import { Button, ConfirmDialog } from "./ui";

export function DeckView({
  deck,
  onBack,
  onStudy,
}: {
  deck: Deck;
  onBack: () => void;
  onStudy: () => void;
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const due = dueCards(deck).length;

  return (
    <section aria-labelledby="deck-heading" className="flex flex-col gap-6">
      <div>
        <Button onClick={onBack} className="-ml-2 border-transparent bg-transparent">
          ← All decks
        </Button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 id="deck-heading" className="truncate text-2xl font-semibold">
            {deck.name}
          </h2>
          <p className="text-sm text-subtle tabular-nums">
            {deck.cards.length} cards · {due} due
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <NewCardDialog deckId={deck.id} />
          <Button variant="primary" disabled={due === 0} onClick={onStudy}>
            {due === 0 ? "Nothing due" : `Study ${due} due`}
          </Button>
        </div>
      </div>

      {deck.cards.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="font-medium">This deck is empty</p>
          <p className="mt-1 text-sm text-subtle">Add a card to get started.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {deck.cards.map((card) => (
            <li
              key={card.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-line bg-surface p-4"
            >
              <div className="min-w-0">
                <p className="font-medium break-words">{card.front}</p>
                <p className="mt-1 text-sm text-subtle break-words">{card.back}</p>
              </div>
              <Button
                variant="danger"
                aria-label={`Delete card: ${card.front.slice(0, 40)}`}
                onClick={() => deleteCard(deck.id, card.id)}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}

      <div className="border-t border-line pt-6">
        <Button variant="danger" onClick={() => setConfirmingDelete(true)}>
          Delete deck
        </Button>
      </div>

      <ConfirmDialog
        open={confirmingDelete}
        onOpenChange={setConfirmingDelete}
        title={`Delete “${deck.name}”?`}
        description="This removes the deck and all of its cards. It can't be undone."
        confirmLabel="Delete deck"
        onConfirm={() => {
          deleteDeck(deck.id);
          onBack();
        }}
      />
    </section>
  );
}
