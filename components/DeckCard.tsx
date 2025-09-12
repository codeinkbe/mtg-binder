import { DeckType } from "@/types/DeckType";
import { Trash2, Edit, Eye } from "lucide-react";

interface DeckCardProps {
  deck: DeckType;
  onEdit?: (deck: DeckType) => void;
  onDelete?: (deckId: string) => void;
  onView?: (deck: DeckType) => void;
}

export default function DeckCard({ deck, onEdit, onDelete, onView }: DeckCardProps) {
  return (
    <div className="p-4 hover:shadow-lg transition-shadow duration-200">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-semibold text-gray-900 truncate">
            {deck.name}
          </h3>
          <div className="flex space-x-1">
            {onView && (
              <button
                onClick={() => onView(deck)}
                className="h-8 w-8 p-0"
              >
                <Eye className="h-4 w-4" />
              </button>
            )}
            {onEdit && (
              <button
                onClick={() => onEdit(deck)}
                className="h-8 w-8 p-0"
              >
                <Edit className="h-4 w-4" />
              </button>
            )}
            {onDelete && (
              <button
                onClick={() => onDelete(deck.id)}
                className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
        
        {deck.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {deck.description}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <span className="text-xs">
            {deck.cards.length} cards
          </span>
          
          <div className="text-xs text-gray-500">
            Created {new Date().toLocaleDateString()}
          </div>
        </div>
      </div>
    </div>
  );
}
