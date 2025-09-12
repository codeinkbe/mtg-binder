"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import useDeckStore from "@/stores/DeckStore";
import SearchComponent from "@/components/SearchComponent";
import SearchResultsGrid from "@/components/SearchResultsGrid";
import CardGrid from "@/components/CardGrid";
import GridColumnSelector from "@/components/GridColumnSelector";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Plus } from "lucide-react";

export default function AddCardsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const deckId = searchParams.get('deckId');
  
  const { getDeckById, addCardToDeck } = useDeckStore();
  const deck = deckId ? getDeckById(deckId) : undefined;

  useEffect(() => {
    if (!deckId || !deck) {
      router.push('/decks');
    }
  }, [deckId, deck, router]);

  if (!deck) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Deck not found</h2>
          <Button onClick={() => router.push('/decks')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Decks
          </Button>
        </div>
      </div>
    );
  }

  const handleAddCard = (card: any) => {
    if (deckId) {
      addCardToDeck(deckId, card);
    }
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Card className="m-4 mb-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => router.push('/decks')}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Decks
                </Button>
                <div>
                  <CardTitle className="text-2xl">{deck.name}</CardTitle>
                  <p className="text-sm text-gray-600 mt-1">
                    {deck.cards.length} cards in deck
                  </p>
                </div>
              </div>
              <GridColumnSelector />
            </div>
          </CardHeader>
        </Card>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-6">
            {/* Search Section */}
            <div>
              <SearchComponent />
              <SearchResultsGrid onAddCard={handleAddCard} existingCards={deck.cards} />
            </div>

            {/* Deck Cards Section */}
            <div>
              <Card className="mb-4">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Cards in {deck.name}
                  </CardTitle>
                </CardHeader>
              </Card>
              <CardGrid cards={deck.cards} showAddButton={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
