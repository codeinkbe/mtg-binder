"use client"

import CardComponent from "@/components/Card";
import useCardStore from "@/stores/CardStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Loader2, Search, CheckCircle } from "lucide-react";

interface SearchResultsGridProps {
    onAddCard?: (card: any) => void;
    existingCards?: any[];
}

export default function SearchResultsGrid({ onAddCard, existingCards }: SearchResultsGridProps) {
    const searchResults = useCardStore((state) => state.searchResults);
    const isLoading = useCardStore((state) => state.isLoading);
    const gridColumns = useCardStore((state) => state.gridColumns);
    
    // Use existingCards if provided, otherwise empty array
    const referenceCards = existingCards || [];
    const handleAddCard = onAddCard;

    const getGridColsClass = (columns: number) => {
        const colMap: { [key: number]: string } = {
            2: "grid-cols-2",
            3: "grid-cols-3",
            4: "grid-cols-4",
            5: "grid-cols-5",
            6: "grid-cols-6",
            7: "grid-cols-7",
            8: "grid-cols-8",
        };
        return colMap[columns] || "grid-cols-3";
    };

    if (isLoading) {
        return (
            <Card>
                <CardContent className="p-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Loader2 className="h-8 w-8 animate-spin" />
                        <p>Loading cards...</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (searchResults.length === 0) {
        return (
            <Card>
                <CardContent className="p-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <Search className="h-8 w-8" />
                        <p>No cards found.</p>
                        <p className="text-sm">Try searching for a card name or set code.</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Search Results
                    <Badge variant="secondary">{searchResults.length} cards</Badge>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className={`grid ${getGridColsClass(gridColumns)} gap-4`}>
                    {searchResults.map((card) => {
                        const isInCollection = referenceCards.some(c => c.id === card.id);
                        return (
                            <div key={card.id} className="relative">
                                <CardComponent 
                                    card={card} 
                                    onClick={handleAddCard ? () => handleAddCard(card) : undefined}
                                    isInCollection={isInCollection}
                                />
                                {isInCollection && (
                                    <div className="absolute top-2 right-2 z-10">
                                        <Badge className="bg-green-500 hover:bg-green-500">
                                            <CheckCircle className="h-3 w-3 mr-1" />
                                            Added
                                        </Badge>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}
