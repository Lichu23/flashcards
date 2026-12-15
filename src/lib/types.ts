export type Card = {
  id: string;
  front: string;
  back: string;
  /** Leitner box, 0 (new or forgotten) to 5 (well known). */
  box: number;
  /** Epoch ms when the card is next due. */
  dueAt: number;
};

export type Deck = {
  id: string;
  name: string;
  cards: Card[];
};

export type State = {
  version: 1;
  decks: Deck[];
};
