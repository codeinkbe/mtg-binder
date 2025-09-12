import { CardType } from "@/types/CardType";

export interface ICardRepository {
  saveCards(cards: CardType[]): void;
  loadCards(): CardType[];
}

export interface ICardSearchService {
  searchCards(query: string): Promise<CardType[]>;
  searchCardsBySet(setCode: string): Promise<CardType[]>;
}

export interface ICardFilterService {
  filterCards(cards: CardType[], term: string): CardType[];
}

export interface IPaginationService {
  paginateCards(cards: CardType[], page: number, itemsPerPage: number): {
    paginatedCards: CardType[];
    totalPages: number;
  };
}
