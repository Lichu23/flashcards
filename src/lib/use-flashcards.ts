"use client";

import { useSyncExternalStore } from "react";
import { getServerSnapshot, getSnapshot, isServerSnapshot, subscribe } from "./store";

export function useFlashcards() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return { decks: state.decks, ready: !isServerSnapshot(state) };
}
