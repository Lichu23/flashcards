"use client";

import { Progress } from "@base-ui/react/progress";
import { useEffect, useState } from "react";
import { dueCards } from "@/lib/srs";
import { reviewCard } from "@/lib/store";
import type { Deck } from "@/lib/types";
import { Button } from "./ui";

export function Study({ deck, onExit }: { deck: Deck; onExit: () => void }) {
  // The queue is fixed when the session starts; "Again" cards go to the end.
  const [queue, setQueue] = useState<string[]>(() => dueCards(deck).map((card) => card.id));
  const [total] = useState(queue.length);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = deck.cards.find((c) => c.id === queue[index]);
  const finished = index >= queue.length || !card;

  function grade(good: boolean) {
    if (!card) return;
    reviewCard(deck.id, card.id, good);
    if (!good) setQueue((q) => [...q, card.id]);
    setIndex((i) => i + 1);
    setFlipped(false);
  }

  useEffect(() => {
    if (finished || !flipped) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "1") grade(false);
      if (event.key === "2") grade(true);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (finished) {
    return (
      <section aria-labelledby="done-heading" className="flex flex-col items-center gap-4 py-16 text-center">
        <h2 id="done-heading" className="text-2xl font-semibold text-balance">
          {total === 0 ? "Nothing to study" : "Session complete"}
        </h2>
        <p className="text-subtle">
          {total === 0
            ? "No cards are due in this deck."
            : `You reviewed ${total} ${total === 1 ? "card" : "cards"}. Come back when more are due.`}
        </p>
        <Button variant="primary" onClick={onExit}>
          Back to deck
        </Button>
      </section>
    );
  }

  return (
    <section aria-labelledby="study-heading" className="flex flex-col gap-6">
      <div className="flex items-center justify-between gap-4">
        <h2 id="study-heading" className="truncate text-lg font-semibold">
          {deck.name}
        </h2>
        <Button onClick={onExit}>End session</Button>
      </div>

      <Progress.Root value={Math.min(index, total)} max={total} className="flex flex-col gap-1.5">
        <Progress.Label className="text-sm text-subtle tabular-nums">
          Card {Math.min(index + 1, queue.length)} of {queue.length}
        </Progress.Label>
        <Progress.Track className="h-2 overflow-hidden rounded-full bg-muted">
          <Progress.Indicator className="h-full rounded-full bg-accent transition-[width] duration-300 motion-reduce:transition-none" />
        </Progress.Track>
      </Progress.Root>

      <div
        className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-3xl border border-line bg-surface p-8 text-center"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-subtle">
          {flipped ? "Answer" : "Question"}
        </p>
        <p className="text-2xl font-semibold break-words text-balance">
          {flipped ? card.back : card.front}
        </p>
      </div>

      {flipped ? (
        <div className="grid grid-cols-2 gap-3">
          <Button variant="danger" onClick={() => grade(false)}>
            Again <kbd className="text-xs opacity-70">1</kbd>
          </Button>
          <Button variant="primary" onClick={() => grade(true)}>
            Got it <kbd className="text-xs opacity-70">2</kbd>
          </Button>
        </div>
      ) : (
        <Button variant="primary" autoFocus onClick={() => setFlipped(true)}>
          Show answer
        </Button>
      )}
    </section>
  );
}
