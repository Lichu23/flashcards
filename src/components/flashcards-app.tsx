"use client";

import { useState } from "react";
import { useFlashcards } from "@/lib/use-flashcards";
import { DeckList } from "./deck-list";
import { DeckView } from "./deck-view";
import { Study } from "./study";

type View = { name: "decks" } | { name: "deck"; deckId: string } | { name: "study"; deckId: string };

export function FlashcardsApp() {
  const { decks, ready } = useFlashcards();
  const [view, setView] = useState<View>({ name: "decks" });

  if (!ready) {
    return <p className="py-16 text-center text-subtle">Loading your decks…</p>;
  }

  const deck = view.name === "decks" ? undefined : decks.find((d) => d.id === view.deckId);

  if (view.name === "study" && deck) {
    return <Study deck={deck} onExit={() => setView({ name: "deck", deckId: deck.id })} />;
  }
  if (view.name === "deck" && deck) {
    return (
      <DeckView
        deck={deck}
        onBack={() => setView({ name: "decks" })}
        onStudy={() => setView({ name: "study", deckId: deck.id })}
      />
    );
  }
  return <DeckList decks={decks} onOpen={(deckId) => setView({ name: "deck", deckId })} />;
}
