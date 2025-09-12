import { CardType } from "@/types/CardType";
import { IPaginationService } from "../interfaces/ICardRepository";

export class PaginationService implements IPaginationService {
  paginateCards(cards: CardType[], page: number, itemsPerPage: number): {
    paginatedCards: CardType[];
    totalPages: number;
  } {
    const totalPages = Math.ceil(cards.length / itemsPerPage);
    const validPage = Math.max(1, Math.min(page, totalPages));
    const startIndex = (validPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedCards = cards.slice(startIndex, endIndex);

    return {
      paginatedCards,
      totalPages,
    };
  }
}
