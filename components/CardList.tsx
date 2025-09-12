"use client";

import ListCard from "./ui/ListCard";

interface CardListProps {
  cards: any[];
  onRemoveCard?: (cardId: string) => void;
}

export default function CardList({ cards, onRemoveCard }: CardListProps) {
  if (cards.length === 0) {
    return (
      <div>
        <div className="p-8 text-center">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <p>No cards in this deck.</p>
            <p className="text-sm">Add some cards to this deck!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {cards.map((card) => (
        <ListCard key={card.id} card={card} />
      ))}
    </div>
  );
}
