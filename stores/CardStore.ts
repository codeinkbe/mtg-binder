import { CardType } from "@/types/CardType";
import { create } from "zustand";
import { combine } from "zustand/middleware";
import { searchCardsBySet, searchCards } from "@/utils/mtgApi";

// Initialize with empty array for SSR
const cards: CardType[] = [];

interface CardStore {
  cards: CardType[];
  searchResults: CardType[];
  filterTerm: string;
  searchTerm: string;
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
  currentPage: number;
  itemsPerPage: number;
  gridColumns: number;
  setFilterTerm: (term: string) => void;
  setSearchTerm: (term: string) => void;
  setSearchResults: (results: CardType[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  setGridColumns: (columns: number) => void;
  searchCardsBySet: (setCode: string) => Promise<void>;
  searchCards: (query: string) => Promise<void>;
  initializeFromStorage: () => void;
  filteredCards: CardType[];
  paginatedCards: CardType[];
  totalPages: number;
  countCards: () => number;
}

const useCardStore = create<CardStore>()(
  combine(
    {
      cards: cards,
      searchResults: [] as CardType[],
      filterTerm: "",
      searchTerm: "",
      isLoading: false,
      error: null as string | null,
      isInitialized: false,
      currentPage: 1,
      itemsPerPage: 12,
      gridColumns: 3,
      filteredCards: cards,
      paginatedCards: cards,
      totalPages: 1,
    },
    (set, get) => ({
      setFilterTerm: (term: string) => {
        set((state) => {
          const filtered = state.cards.filter((card) => 
            card.name.toLowerCase().includes(term.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedCards = filtered.slice(startIndex, endIndex);
          
          return {
            filterTerm: term,
            filteredCards: filtered,
            currentPage: newPage,
            totalPages,
            paginatedCards,
          };
        });
      },
      setSearchTerm: (term: string) => {
        set({ searchTerm: term });
      },
      setSearchResults: (results: CardType[]) => {
        set({ searchResults: results });
      },
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
      setError: (error: string | null) => {
        set({ error });
      },
      setCurrentPage: (page: number) => {
        set((state) => {
          const totalPages = Math.ceil(state.filteredCards.length / state.itemsPerPage);
          const newPage = Math.max(1, Math.min(page, totalPages));
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedCards = state.filteredCards.slice(startIndex, endIndex);
          
          return {
            currentPage: newPage,
            paginatedCards,
          };
        });
      },
      setItemsPerPage: (items: number) => {
        set((state) => {
          const newItemsPerPage = Math.max(1, items);
          const totalPages = Math.ceil(state.filteredCards.length / newItemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * newItemsPerPage;
          const endIndex = startIndex + newItemsPerPage;
          const paginatedCards = state.filteredCards.slice(startIndex, endIndex);
          
          return {
            itemsPerPage: newItemsPerPage,
            currentPage: newPage,
            totalPages,
            paginatedCards,
          };
        });
      },
      setGridColumns: (columns: number) => {
        set((state) => {
          const newColumns = Math.max(2, Math.min(8, columns));
          // Adjust itemsPerPage to be a multiple of columns for better pagination
          const newItemsPerPage = Math.max(newColumns * 4, 12); // At least 4 rows
          const totalPages = Math.ceil(state.filteredCards.length / newItemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * newItemsPerPage;
          const endIndex = startIndex + newItemsPerPage;
          const paginatedCards = state.filteredCards.slice(startIndex, endIndex);
          
          return {
            gridColumns: newColumns,
            itemsPerPage: newItemsPerPage,
            currentPage: newPage,
            totalPages,
            paginatedCards,
          };
        });
      },
      searchCardsBySet: async (setCode: string) => {
        set({ isLoading: true, error: null });
        try {
          const results = await searchCardsBySet(setCode);
          set({ searchResults: results, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to search cards',
            isLoading: false 
          });
        }
      },
      searchCards: async (query: string) => {
        set({ isLoading: true, error: null });
        try {
          const results = await searchCards(query);
          set({ searchResults: results, isLoading: false });
        } catch (error) {
          set({ 
            error: error instanceof Error ? error.message : 'Failed to search cards',
            isLoading: false 
          });
        }
      },
      countCards: () => get().filteredCards.length,
      initializeFromStorage: () => {
        if (typeof window === 'undefined' || get().isInitialized) return;
        
        set((state) => ({
          isInitialized: true,
        }));
      },
    })
  )
);

export default useCardStore;

