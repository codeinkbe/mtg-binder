"use client";

import { useState, useEffect } from "react";
import CardList from "@/components/CardList";
import FilterComponent from "@/components/FilterComponent";
import useDeckStore from "@/stores/DeckStore";
import { Library, CreditCard } from "lucide-react";
import DeckSummery from "./ui/DeckSummery";
import DeckSelector from "./ui/DeckSelector";

export default function Sidebar() {
  const { decks, getDeckById, initializeFromStorage, removeCardFromDeck } =
    useDeckStore();
  const [selectedDeckId, setSelectedDeckId] = useState<string>("");
  const [selectedDeck, setSelectedDeck] = useState<any>(null);
  const [filterTerm, setFilterTerm] = useState<string>("");

  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

  useEffect(() => {
    if (selectedDeckId && decks.length > 0) {
      const deck = getDeckById(selectedDeckId);
      setSelectedDeck(deck);
    } else {
      setSelectedDeck(null);
    }
  }, [selectedDeckId, decks, getDeckById]);

  const handleDeckChange = (deckId: string) => {
    setSelectedDeckId(deckId);
    setFilterTerm(""); // Reset filter when changing decks
  };

  const handleRemoveCard = (cardId: string) => {
    if (selectedDeckId) {
      removeCardFromDeck(selectedDeckId, cardId);
    }
  };

  const handleFilterChange = (term: string) => {
    setFilterTerm(term);
  };

  // Filter cards based on the filter term
  const filteredCards =
    selectedDeck?.cards?.filter((card: any) =>
      card.name.toLowerCase().includes(filterTerm.toLowerCase())
    ) || [];

  return (
    <div className=" w-full bg-muted/50 border-r flex flex-col h-screen p-4 gap-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Library className="h-4 w-4" />
        <span className="text-sm font-medium">Deck Collection</span>
        <span className="text-sm font-medium">{decks.length} decks</span>
      </div>

      {/* Deck Selector */}
      <DeckSelector selectedDeckId={selectedDeckId} onDeckChange={handleDeckChange} />
      {/* Filter - only show when deck is selected */}
      {selectedDeck && (
        <FilterComponent
          filterTerm={filterTerm}
          onFilterChange={handleFilterChange}
          placeholder="Search cards in this deck..."
        />
      )}

      {/* Deck Summary - only show when deck is selected */}
      {selectedDeck && <DeckSummery />}

      {/* Cards List - only show when deck is selected */}
      {selectedDeck && (
        <CardList cards={filteredCards} onRemoveCard={handleRemoveCard} />
      )}
    </div>
  );
}
