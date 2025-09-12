import { DeckType } from "@/types/DeckType";
import DeckCard from "./DeckCard";
import { Plus } from "lucide-react";

interface DeckGridProps {
  decks: DeckType[];
  onEdit?: (deck: DeckType) => void;
  onDelete?: (deckId: string) => void;
  onView?: (deck: DeckType) => void;
  onCreate?: () => void;
  gridColumns?: number;
}

export default function DeckGrid({ 
  decks, 
  onEdit, 
  onDelete, 
  onView, 
  onCreate,
  gridColumns = 3 
}: DeckGridProps) {
  const gridColsClass = {
    2: "grid-cols-2",
    3: "grid-cols-3",
    4: "grid-cols-4",
    5: "grid-cols-5",
    6: "grid-cols-6",
    7: "grid-cols-7",
    8: "grid-cols-8",
  }[gridColumns] || "grid-cols-3";

  return (
    <div className="space-y-4">
      {decks.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 mb-4">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No decks yet</h3>
            <p className="text-gray-500 mb-6">
              Create your first deck to start organizing your Magic: The Gathering cards.
            </p>
            {onCreate && (
              <button onClick={onCreate} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Deck
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className={`grid ${gridColsClass} gap-4`}>
          {onCreate && (
            <div className="flex items-center justify-center">
              <button
                onClick={onCreate}
                className="h-32 w-full border-2 border-dashed border-gray-300 hover:border-gray-400 hover:bg-gray-50 flex flex-col items-center justify-center gap-2"
              >
                <Plus className="h-8 w-8 text-gray-400" />
                <span className="text-gray-600 font-medium">Create New Deck</span>
              </button>
            </div>
          )}
          
          {decks.map((deck) => (
            <DeckCard
              key={deck.id}
              deck={deck}
              onEdit={onEdit}
              onDelete={onDelete}
              onView={onView}
            />
          ))}
        </div>
      )}
    </div>
  );
}
