'use client';

import useCardStore from "@/stores/CardStore";

// overview of my collections
export default function CollectionsPage() {
    const paginatedCards = useCardStore((state) => state.paginatedCards);
    return (
        <div>
            <h1>Collections</h1>
            <pre>{JSON.stringify(paginatedCards, null, 2)}</pre>
            
        </div>
    );
}