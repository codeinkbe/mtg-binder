import { CardType } from "@/types/CardType";
import { ICardSearchService } from "../interfaces/ICardRepository";
import { searchCardsBySet, searchCards } from "@/utils/mtgApi";

export class CardSearchService implements ICardSearchService {
  async searchCards(query: string): Promise<CardType[]> {
    return await searchCards(query);
  }

  async searchCardsBySet(setCode: string): Promise<CardType[]> {
    return await searchCardsBySet(setCode);
  }
}
