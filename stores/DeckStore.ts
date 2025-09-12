import { DeckType } from "@/types/DeckType";
import { create } from "zustand";
import { combine } from "zustand/middleware";

// Load decks from localStorage on initialization
const loadDecksFromStorage = (): DeckType[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem('mtg-binder-decks');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

// Initialize with empty array for SSR, will be populated on client
const decks: DeckType[] = [];

interface DeckStore {
  decks: DeckType[];
  filterTerm: string;
  searchTerm: string;
  isLoading: boolean;
  error: string | null;
  isInitialized: boolean;
  currentPage: number;
  itemsPerPage: number;
  gridColumns: number;
  setDecks: (nextDecks: DeckType[] | ((decks: DeckType[]) => DeckType[])) => void;
  setFilterTerm: (term: string) => void;
  setSearchTerm: (term: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setCurrentPage: (page: number) => void;
  setItemsPerPage: (items: number) => void;
  setGridColumns: (columns: number) => void;
  addDeck: (deck: DeckType) => void;
  updateDeck: (deckId: string, updatedDeck: Partial<DeckType>) => void;
  removeDeck: (deckId: string) => void;
  addCardToDeck: (deckId: string, card: any) => void;
  removeCardFromDeck: (deckId: string, cardId: string) => void;
  initializeFromStorage: () => void;
  filteredDecks: DeckType[];
  paginatedDecks: DeckType[];
  totalPages: number;
  countDecks: () => number;
  getDeckById: (deckId: string) => DeckType | undefined;
}

const useDeckStore = create<DeckStore>()(
  combine(
    {
      decks: decks,
      filterTerm: "",
      searchTerm: "",
      isLoading: false,
      error: null as string | null,
      isInitialized: false,
      currentPage: 1,
      itemsPerPage: 12,
      gridColumns: 3,
      filteredDecks: decks,
      paginatedDecks: decks,
      totalPages: 1,
    },
    (set, get) => ({
      setDecks: (nextDecks: DeckType[] | ((decks: DeckType[]) => DeckType[])) => {
        set((state) => {
          const newDecks = typeof nextDecks === 'function' ? nextDecks(state.decks) : nextDecks;
          // Save to localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('mtg-binder-decks', JSON.stringify(newDecks));
          }
          return { decks: newDecks };
        });
      },
      setFilterTerm: (term: string) => {
        set((state) => {
          const filtered = state.decks.filter((deck) => 
            deck.name.toLowerCase().includes(term.toLowerCase()) ||
            deck.description.toLowerCase().includes(term.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = filtered.slice(startIndex, endIndex);
          
          return {
            filterTerm: term,
            filteredDecks: filtered,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      setSearchTerm: (term: string) => {
        set({ searchTerm: term });
      },
      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },
      setError: (error: string | null) => {
        set({ error });
      },
      setCurrentPage: (page: number) => {
        set((state) => {
          const totalPages = Math.ceil(state.filteredDecks.length / state.itemsPerPage);
          const newPage = Math.max(1, Math.min(page, totalPages));
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = state.filteredDecks.slice(startIndex, endIndex);
          
          return {
            currentPage: newPage,
            paginatedDecks,
          };
        });
      },
      setItemsPerPage: (items: number) => {
        set((state) => {
          const newItemsPerPage = Math.max(1, items);
          const totalPages = Math.ceil(state.filteredDecks.length / newItemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * newItemsPerPage;
          const endIndex = startIndex + newItemsPerPage;
          const paginatedDecks = state.filteredDecks.slice(startIndex, endIndex);
          
          return {
            itemsPerPage: newItemsPerPage,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      setGridColumns: (columns: number) => {
        set((state) => {
          const newColumns = Math.max(2, Math.min(8, columns));
          // Adjust itemsPerPage to be a multiple of columns for better pagination
          const newItemsPerPage = Math.max(newColumns * 4, 12); // At least 4 rows
          const totalPages = Math.ceil(state.filteredDecks.length / newItemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * newItemsPerPage;
          const endIndex = startIndex + newItemsPerPage;
          const paginatedDecks = state.filteredDecks.slice(startIndex, endIndex);
          
          return {
            gridColumns: newColumns,
            itemsPerPage: newItemsPerPage,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      addDeck: (deck: DeckType) => {
        set((state) => {
          const isAlreadyAdded = state.decks.some(d => d.id === deck.id);
          if (isAlreadyAdded) return state;
          
          const newDecks = [...state.decks, deck];
          // Update filteredDecks based on current filter term
          const filtered = newDecks.filter((deck) => 
            deck.name.toLowerCase().includes(state.filterTerm.toLowerCase()) ||
            deck.description.toLowerCase().includes(state.filterTerm.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = filtered.slice(startIndex, endIndex);
          
          // Save to localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('mtg-binder-decks', JSON.stringify(newDecks));
          }
          return { 
            decks: newDecks,
            filteredDecks: filtered,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      updateDeck: (deckId: string, updatedDeck: Partial<DeckType>) => {
        set((state) => {
          const newDecks = state.decks.map(deck => 
            deck.id === deckId ? { ...deck, ...updatedDeck } : deck
          );
          // Update filteredDecks based on current filter term
          const filtered = newDecks.filter((deck) => 
            deck.name.toLowerCase().includes(state.filterTerm.toLowerCase()) ||
            deck.description.toLowerCase().includes(state.filterTerm.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = filtered.slice(startIndex, endIndex);
          
          // Save to localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('mtg-binder-decks', JSON.stringify(newDecks));
          }
          return { 
            decks: newDecks,
            filteredDecks: filtered,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      removeDeck: (deckId: string) => {
        set((state) => {
          const newDecks = state.decks.filter(deck => deck.id !== deckId);
          // Update filteredDecks based on current filter term
          const filtered = newDecks.filter((deck) => 
            deck.name.toLowerCase().includes(state.filterTerm.toLowerCase()) ||
            deck.description.toLowerCase().includes(state.filterTerm.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = filtered.slice(startIndex, endIndex);
          
          // Save to localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('mtg-binder-decks', JSON.stringify(newDecks));
          }
          return { 
            decks: newDecks,
            filteredDecks: filtered,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      addCardToDeck: (deckId: string, card: any) => {
        set((state) => {
          const newDecks = state.decks.map(deck => {
            if (deck.id === deckId) {
              const isCardAlreadyInDeck = deck.cards.some(c => c.id === card.id);
              if (isCardAlreadyInDeck) return deck;
              return { ...deck, cards: [...deck.cards, card] };
            }
            return deck;
          });
          
          // Update filteredDecks based on current filter term
          const filtered = newDecks.filter((deck) => 
            deck.name.toLowerCase().includes(state.filterTerm.toLowerCase()) ||
            deck.description.toLowerCase().includes(state.filterTerm.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = filtered.slice(startIndex, endIndex);
          
          // Save to localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('mtg-binder-decks', JSON.stringify(newDecks));
          }
          return { 
            decks: newDecks,
            filteredDecks: filtered,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      removeCardFromDeck: (deckId: string, cardId: string) => {
        set((state) => {
          const newDecks = state.decks.map(deck => {
            if (deck.id === deckId) {
              return { ...deck, cards: deck.cards.filter(card => card.id !== cardId) };
            }
            return deck;
          });
          
          // Update filteredDecks based on current filter term
          const filtered = newDecks.filter((deck) => 
            deck.name.toLowerCase().includes(state.filterTerm.toLowerCase()) ||
            deck.description.toLowerCase().includes(state.filterTerm.toLowerCase())
          );
          const totalPages = Math.ceil(filtered.length / state.itemsPerPage);
          const newPage = Math.min(state.currentPage, totalPages);
          const startIndex = (newPage - 1) * state.itemsPerPage;
          const endIndex = startIndex + state.itemsPerPage;
          const paginatedDecks = filtered.slice(startIndex, endIndex);
          
          // Save to localStorage
          if (typeof window !== 'undefined') {
            localStorage.setItem('mtg-binder-decks', JSON.stringify(newDecks));
          }
          return { 
            decks: newDecks,
            filteredDecks: filtered,
            currentPage: newPage,
            totalPages,
            paginatedDecks,
          };
        });
      },
      countDecks: () => get().filteredDecks.length,
      getDeckById: (deckId: string) => get().decks.find(deck => deck.id === deckId),
      initializeFromStorage: () => {
        if (typeof window === 'undefined' || get().isInitialized) return;
        
        const storedDecks = loadDecksFromStorage();
        const totalPages = Math.ceil(storedDecks.length / get().itemsPerPage);
        const startIndex = 0;
        const endIndex = get().itemsPerPage;
        const paginatedDecks = storedDecks.slice(startIndex, endIndex);
        
        set((state) => ({
          decks: storedDecks,
          filteredDecks: storedDecks,
          paginatedDecks,
          totalPages,
          isInitialized: true,
        }));
      },
    })
  )
);

export default useDeckStore;