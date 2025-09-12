"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DeckType } from "@/types/DeckType";
import useDeckStore from "@/stores/DeckStore";
import DeckGrid from "./DeckGrid";
import { Search, Plus, Filter } from "lucide-react";

export default function DeckOverview() {
  const router = useRouter();
  const {
    decks,
    filteredDecks,
    paginatedDecks,
    filterTerm,
    searchTerm,
    isLoading,
    error,
    isInitialized,
    currentPage,
    totalPages,
    itemsPerPage,
    gridColumns,
    setFilterTerm,
    setSearchTerm,
    setCurrentPage,
    setItemsPerPage,
    setGridColumns,
    addDeck,
    updateDeck,
    removeDeck,
    initializeFromStorage,
    countDecks,
  } = useDeckStore();

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newDeck, setNewDeck] = useState({
    name: "",
    description: "",
  });

  useEffect(() => {
    initializeFromStorage();
  }, [initializeFromStorage]);

  const handleCreateDeck = () => {
    if (!newDeck.name.trim()) return;

    const deck: DeckType = {
      id: `deck-${Date.now()}`,
      name: newDeck.name.trim(),
      description: newDeck.description.trim(),
      cards: [],
    };

    addDeck(deck);
    setNewDeck({ name: "", description: "" });
    setShowCreateForm(false);
  };

  const handleEditDeck = (deck: DeckType) => {
    const newName = prompt("Enter new deck name:", deck.name);
    if (newName && newName.trim() !== deck.name) {
      updateDeck(deck.id, { name: newName.trim() });
    }
  };

  const handleDeleteDeck = (deckId: string) => {
    if (confirm("Are you sure you want to delete this deck?")) {
      removeDeck(deckId);
    }
  };

  const handleViewDeck = (deck: DeckType) => {
    // Navigate to add cards page for this deck
    router.push(`/decks/add_cards?deckId=${deck.id}`);
  };

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading decks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Decks</h1>
          <p className="text-gray-600">
            {countDecks()} deck{countDecks() !== 1 ? 's' : ''} total
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Create Deck
        </button>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            placeholder="Search decks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <input
            placeholder="Filter decks..."
            value={filterTerm}
            onChange={(e) => setFilterTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Create Deck Form */}
      {showCreateForm && (
        <div className="bg-gray-50 p-4 rounded-lg border">
          <h3 className="text-lg font-medium mb-4">Create New Deck</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deck Name
              </label>
              <input
                placeholder="Enter deck name"
                value={newDeck.name}
                onChange={(e) => setNewDeck({ ...newDeck, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description (optional)
              </label>
              <input
                placeholder="Enter deck description"
                value={newDeck.description}
                onChange={(e) => setNewDeck({ ...newDeck, description: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={handleCreateDeck} disabled={!newDeck.name.trim()}>
                Create Deck
              </button>
              <button
                disabled={!newDeck.name.trim()}
                onClick={() => {
                  setShowCreateForm(false);
                  setNewDeck({ name: "", description: "" });
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {/* Decks Grid */}
      <DeckGrid
        decks={paginatedDecks}
        onEdit={handleEditDeck}
        onDelete={handleDeleteDeck}
        onView={handleViewDeck}
        onCreate={() => setShowCreateForm(true)}
        gridColumns={gridColumns}
      />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing {((currentPage - 1) * itemsPerPage) + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredDecks.length)} of{" "}
            {filteredDecks.length} decks
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className="w-8 h-8 p-0"
                >
                  {page}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
