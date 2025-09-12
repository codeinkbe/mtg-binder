"use client"

import { Search } from "lucide-react";

interface FilterComponentProps {
    filterTerm: string;
    onFilterChange: (term: string) => void;
    placeholder?: string;
}

export default function FilterComponent({ 
    filterTerm, 
    onFilterChange, 
    placeholder = "Search cards..." 
}: FilterComponentProps) {
    return (
        <div className="space-y-2">
            <span className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                Filter Cards
            </span>
            <input 
                id="filter"
                type="text" 
                value={filterTerm}
                onChange={(e) => onFilterChange(e.target.value)} 
                placeholder={placeholder}
            />
        </div>
    )
}