"use client"

import { useState } from "react";
import useCardStore from "@/stores/CardStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Search, X } from "lucide-react";

export default function SearchComponent() {
    const [cardName, setCardName] = useState("");
    const [setCode, setSetCode] = useState("");
    const { 
        searchTerm, 
        setSearchTerm, 
        searchCards, 
        searchCardsBySet, 
        isLoading, 
        error 
    } = useCardStore();

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const cardNameTrimmed = cardName.trim();
        const setCodeTrimmed = setCode.trim();
        
        // If both fields are empty, don't search
        if (!cardNameTrimmed && !setCodeTrimmed) return;
        
        let searchQuery = "";
        let searchDescription = "";
        
        if (cardNameTrimmed && setCodeTrimmed) {
            // Both fields filled - search for card name in specific set
            searchQuery = `${cardNameTrimmed} set:${setCodeTrimmed}`;
            searchDescription = `"${cardNameTrimmed}" in set "${setCodeTrimmed}"`;
        } else if (cardNameTrimmed) {
            // Only card name filled
            searchQuery = cardNameTrimmed;
            searchDescription = `"${cardNameTrimmed}"`;
        } else if (setCodeTrimmed) {
            // Only set code filled
            searchQuery = `set:${setCodeTrimmed}`;
            searchDescription = `set "${setCodeTrimmed}"`;
        }
        
        setSearchTerm(searchDescription);
        await searchCards(searchQuery);
    };

    const clearSearch = () => {
        setCardName("");
        setSetCode("");
        setSearchTerm("");
    };

    return (
        <Card className="w-full max-w-4xl mx-auto mb-6">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Search className="h-5 w-5" />
                    Search Magic: The Gathering Cards
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="cardName">Card Name</Label>
                            <Input
                                id="cardName"
                                type="text"
                                value={cardName}
                                onChange={(e) => setCardName(e.target.value)}
                                placeholder="e.g., Lightning Bolt, Black Lotus"
                                disabled={isLoading}
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <Label htmlFor="setCode">Set Code</Label>
                            <Input
                                id="setCode"
                                type="text"
                                value={setCode}
                                onChange={(e) => setSetCode(e.target.value)}
                                placeholder="e.g., DOM, M21, NEO, MH2"
                                disabled={isLoading}
                            />
                        </div>
                    </div>
                    
                    <div className="flex gap-2 justify-center">
                        <Button
                            type="submit"
                            disabled={isLoading || (!cardName.trim() && !setCode.trim())}
                            className="px-8"
                        >
                            {isLoading ? "Searching..." : "Search Cards"}
                        </Button>
                        
                        {(cardName.trim() || setCode.trim()) && (
                            <Button
                                type="button"
                                variant="outline"
                                onClick={clearSearch}
                                disabled={isLoading}
                                className="px-6"
                            >
                                <X className="h-4 w-4 mr-2" />
                                Clear
                            </Button>
                        )}
                    </div>
                </form>

                {error && (
                    <Alert className="mt-4" variant="destructive">
                        <AlertDescription>
                            Error: {error}
                        </AlertDescription>
                    </Alert>
                )}

                {searchTerm && (
                    <div className="mt-4 text-sm text-muted-foreground text-center">
                        Showing results for: {searchTerm}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
