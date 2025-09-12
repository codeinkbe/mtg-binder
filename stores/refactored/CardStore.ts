import { CardType } from "@/types/CardType";
import { create } from "zustand";
import { ICardRepository, ICardSearchService, ICardFilterService, IPaginationService } from "../interfaces/ICardRepository";
import { LocalStorageCardRepository } from "../services/LocalStorageCardRepository";
import { CardSearchService } from "../services/CardSearchService";
import { CardFilterService } from "../services/CardFilterService";
import { PaginationService } from "../services/PaginationService";

// Dependency Injection Container
class DIContainer {
  private static instance: DIContainer;
  
  public readonly cardRepository: ICardRepository;
  public readonly searchService: ICardSearchService;
  public readonly filterService: ICardFilterService;
  public readonly paginationService: IPaginationService;

  private constructor() {
    this.cardRepository = new LocalStorageCardRepository();
    this.searchService = new CardSearchService();
    this.filterService = new CardFilterService();
    this.paginationService = new PaginationService();
  }

  static getInstance(): DIContainer {
    if (!DIContainer.instance) {
      DIContainer.instance = new DIContainer();
    }
    return DIContainer.instance;
  }
}

// Separate interfaces for different responsibilities
interface CardCollectionState {
  cards: CardType[];
  isInitialized: boolean;
}

interface SearchState {
  searchResults: CardType[];
  searchTerm: string;
  isLoading: boolean;
  error: string | null;
}

interface FilterState {
  filterTerm: string;
  filteredCards: CardType[];
}

interface PaginationState {
  currentPage: number;
  itemsPerPage: number;
  paginatedCards: CardType[];
  totalPages: number;
}

interface GridState {
  gridColumns: number;
}

// Actions interfaces
interface CardCollectionActions {
  addCard: (card: CardType) => void;
  removeCard: (cardId: string) => void;
  initializeFromStorage: () => void;
  countCards: () => number;
}

interface SearchActions {
  searchCards: (query: string) => Promise<void>;
  searchCardsBySet: (setCode: string) => Promise<void>;
  setSearchTerm: (term: string) => void;
  setSearchResults: (results: CardType[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

interface FilterActions {
  setFilterTerm: (term: string) => void;
}

interface PaginationActions {
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
}

interface GridActions {
  setGridColumns: (columns: number) => void;
}

// Main store interface
type CardStore = CardCollectionState & 
  SearchState & 
  FilterState & 
  PaginationState & 
  GridState & 
  CardCollectionActions & 
  SearchActions & 
  FilterActions & 
  PaginationActions & 
  GridActions;

const useCardStore = create<CardStore>((set, get) => {
  const di = DIContainer.getInstance();

  return {
    // Initial state
    cards: [],
    isInitialized: false,
    searchResults: [],
    searchTerm: "",
    isLoading: false,
    error: null,
    filterTerm: "",
    filteredCards: [],
    currentPage: 1,
    itemsPerPage: 12,
    paginatedCards: [],
    totalPages: 1,
    gridColumns: 3,

    // Card Collection Actions
    addCard: (card: CardType) => {
      const state = get();
      const isAlreadyAdded = state.cards.some(c => c.id === card.id);
      if (isAlreadyAdded) return;

      const newCards = [...state.cards, card];
      di.cardRepository.saveCards(newCards);
      
      // Update filtered cards
      const filtered = di.filterService.filterCards(newCards, state.filterTerm);
      const pagination = di.paginationService.paginateCards(
        filtered, 
        state.currentPage, 
        state.itemsPerPage
      );

      set({
        cards: newCards,
        filteredCards: filtered,
        ...pagination,
      });
    },

    removeCard: (cardId: string) => {
      const state = get();
      const newCards = state.cards.filter(card => card.id !== cardId);
      di.cardRepository.saveCards(newCards);
      
      // Update filtered cards
      const filtered = di.filterService.filterCards(newCards, state.filterTerm);
      const pagination = di.paginationService.paginateCards(
        filtered, 
        state.currentPage, 
        state.itemsPerPage
      );

      set({
        cards: newCards,
        filteredCards: filtered,
        ...pagination,
      });
    },

    initializeFromStorage: () => {
      const state = get();
      if (typeof window === 'undefined' || state.isInitialized) return;
      
      const storedCards = di.cardRepository.loadCards();
      const filtered = di.filterService.filterCards(storedCards, state.filterTerm);
      const pagination = di.paginationService.paginateCards(
        filtered, 
        state.currentPage, 
        state.itemsPerPage
      );

      set({
        cards: storedCards,
        filteredCards: filtered,
        isInitialized: true,
        ...pagination,
      });
    },

    countCards: () => get().filteredCards.length,

    // Search Actions
    searchCards: async (query: string) => {
      set({ isLoading: true, error: null });
      try {
        const results = await di.searchService.searchCards(query);
        set({ searchResults: results, isLoading: false });
      } catch (error) {
        set({ 
          error: error instanceof Error ? error.message : 'Failed to search cards',
          isLoading: false 
        });
      }
    },

    searchCardsBySet: async (setCode: string) => {
      set({ isLoading: true, error: null });
      try {
        const results = await di.searchService.searchCardsBySet(setCode);
        set({ searchResults: results, isLoading: false });
      } catch (error) {
        set({ 
          error: error instanceof Error ? error.message : 'Failed to search cards',
          isLoading: false 
        });
      }
    },

    setSearchTerm: (term: string) => set({ searchTerm: term }),
    setSearchResults: (results: CardType[]) => set({ searchResults: results }),
    setLoading: (loading: boolean) => set({ isLoading: loading }),
    setError: (error: string | null) => set({ error }),

    // Filter Actions
    setFilterTerm: (term: string) => {
      const state = get();
      const filtered = di.filterService.filterCards(state.cards, term);
      const pagination = di.paginationService.paginateCards(
        filtered, 
        state.currentPage, 
        state.itemsPerPage
      );

      set({
        filterTerm: term,
        filteredCards: filtered,
        ...pagination,
      });
    },

    // Pagination Actions
    setCurrentPage: (page: number) => {
      const state = get();
      const pagination = di.paginationService.paginateCards(
        state.filteredCards, 
        page, 
        state.itemsPerPage
      );

      set({
        currentPage: page,
        ...pagination,
      });
    },

    setItemsPerPage: (items: number) => {
      const state = get();
      const newItemsPerPage = Math.max(1, items);
      const pagination = di.paginationService.paginateCards(
        state.filteredCards, 
        state.currentPage, 
        newItemsPerPage
      );

      set({
        itemsPerPage: newItemsPerPage,
        ...pagination,
      });
    },

    // Grid Actions
    setGridColumns: (columns: number) => {
      const newColumns = Math.max(2, Math.min(8, columns));
      const newItemsPerPage = Math.max(newColumns * 4, 12);
      
      const state = get();
      const pagination = di.paginationService.paginateCards(
        state.filteredCards, 
        state.currentPage, 
        newItemsPerPage
      );

      set({
        gridColumns: newColumns,
        itemsPerPage: newItemsPerPage,
        ...pagination,
      });
    },
  };
});

export default useCardStore;
