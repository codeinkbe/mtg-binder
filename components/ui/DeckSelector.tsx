"use client";

import React from "react";
import useDeckStore from "@/stores/DeckStore";

interface DeckSelectorProps {
  selectedDeckId?: string;
  onDeckChange?: (deckId: string) => void;
}

export default function DeckSelector({ selectedDeckId = "", onDeckChange }: DeckSelectorProps) {
  const { decks, getDeckById } = useDeckStore();

  const handleDeckChange = (deckId: string) => {
    onDeckChange?.(deckId);
  };

  return (
    <>
      <button 
        className="btn m-1 w-full" 
        popoverTarget="deck-selector-popover" 
        style={{ anchorName: "--deck-selector-anchor" } as React.CSSProperties}
      >
        {getDeckById(selectedDeckId)?.name || "Select a deck"}
      </button>
      
      <ul 
        className="dropdown menu w-52 rounded-box bg-base-100 shadow-sm"
        popover="auto" 
        id="deck-selector-popover" 
        style={{ positionAnchor: "--deck-selector-anchor" } as React.CSSProperties}
      >
        {decks.map((deck) => (
          <li key={deck.id}>
            <a onClick={() => handleDeckChange(deck.id)}>{deck.name}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
