"use client"

import CardComponent from "@/components/Card";
import useCardStore from "@/stores/CardStore";

interface CardGridProps {
  cards?: any[];
  showAddButton?: boolean;
  onAddCard?: (card: any) => void;
}

export default function CardGrid({ cards, showAddButton = true, onAddCard }: CardGridProps) {
  const storePaginatedCards = useCardStore((state) => state.paginatedCards);
  const currentPage = useCardStore((state) => state.currentPage);
  const totalPages = useCardStore((state) => state.totalPages);
  const gridColumns = useCardStore((state) => state.gridColumns);
  const setCurrentPage = useCardStore((state) => state.setCurrentPage);
  
  // Use provided cards or fall back to store cards
  const paginatedCards = cards || storePaginatedCards;

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };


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


  return (
    <div className="flex flex-col w-full h-full">
      {/* Cards Grid */}
      <div className={`grid ${getGridColsClass(gridColumns)} gap-4 w-full flex-1`}>
        {paginatedCards.map((card) => (
          <CardComponent 
            key={card.id} 
            card={card} 
            onClick={showAddButton && onAddCard ? () => onAddCard(card) : undefined}
          />
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="mt-6 flex justify-center">
          <div>
            <div>
              <div>
                <button
                  onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                  className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </div>
              
              {/* {renderPaginationItems()} */}
              
              <div>
                <button
                  onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                  className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}