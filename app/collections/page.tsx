'use client';

import { useState, useEffect } from "react";
import PlayCard from "@/components/PlayCard";
import useDeckStore from "@/stores/DeckStore";
import { CreditCard } from "lucide-react";

// overview of my collections
export default function CollectionsPage() {
    const { decks, getDeckById, initializeFromStorage } = useDeckStore();
    const [selectedDeckId, setSelectedDeckId] = useState<string>("");
    const [selectedDeck, setSelectedDeck] = useState<any>(null);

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
    };

    return (
        <div className="p-4 space-y-4">
            <div>
                <div>
                    <span className="flex items-center gap-2">
                        <CreditCard className="h-5 w-5" />
                        Collection Overview
                    </span>
                </div>
                <div>
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Select Deck to View</label>
                            <select value={selectedDeckId} onChange={(e) => handleDeckChange(e.target.value)}>
                                <option>
                                    <option>Choose a deck to view</option>
                                </option>
                                <select>
                                    {decks.map((deck) => (
                                        <option key={deck.id} value={deck.id}>
                                            <div className="flex items-center gap-2">
                                                <CreditCard className="h-4 w-4" />
                                                <span>{deck.name}</span>
                                                <span className="ml-auto text-xs text-gray-500">
                                                    {deck.cards.length} cards
                                                </span>
                                            </div>
                                        </option>
                                    ))}
                                </select>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {selectedDeck ? (
                <div className="grid grid-cols-8 gap-4">
                    {selectedDeck.cards.map((card: any) => (
                        <PlayCard key={card.id} Card={card} />
                    ))}
                </div>
            ) : (
                <div>
                    <div className="p-8 text-center">
                        <div className="flex flex-col items-center gap-2 text-muted-foreground">
                            <CreditCard className="h-8 w-8" />
                            <p>Select a deck to view its cards</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}