import { CardType } from "./CardType";

interface DeckType {
  id: string;
  name: string;
  description: string;
  cards: CardType[];
}

export type { DeckType };