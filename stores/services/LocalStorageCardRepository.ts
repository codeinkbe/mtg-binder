import { CardType } from "@/types/CardType";
import { ICardRepository } from "../interfaces/ICardRepository";

export class LocalStorageCardRepository implements ICardRepository {
  private readonly storageKey = 'mtg-binder-cards';

  saveCards(cards: CardType[]): void {
    if (typeof window === 'undefined') return;
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(cards));
    } catch (error) {
      console.error('Failed to save cards to localStorage:', error);
    }
  }

  loadCards(): CardType[] {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Failed to load cards from localStorage:', error);
      return [];
    }
  }
}
