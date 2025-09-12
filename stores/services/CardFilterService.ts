import { CardType } from "@/types/CardType";
import { ICardFilterService } from "../interfaces/ICardRepository";

export class CardFilterService implements ICardFilterService {
  filterCards(cards: CardType[], term: string): CardType[] {
    if (!term.trim()) return cards;
    
    return cards.filter((card) => 
      card.name.toLowerCase().includes(term.toLowerCase())
    );
  }
}
