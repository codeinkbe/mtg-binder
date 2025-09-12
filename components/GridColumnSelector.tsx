"use client"

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import useCardStore from "@/stores/CardStore";

export default function GridColumnSelector() {
  const gridColumns = useCardStore((state) => state.gridColumns);
  const setGridColumns = useCardStore((state) => state.setGridColumns);

  const handleColumnChange = (columns: number) => {
    setGridColumns(columns);
  };

  return (
    <div className="flex items-center gap-3">
      <Label htmlFor="column-selector" className="text-sm font-medium">
        Cards per row:
      </Label>
      <div className="flex gap-1">
        {[2, 3, 4, 5, 6, 7, 8].map((columns) => (
          <Button
            key={columns}
            variant={gridColumns === columns ? "default" : "outline"}
            size="sm"
            onClick={() => handleColumnChange(columns)}
            className="w-10 h-8"
          >
            {columns}
          </Button>
        ))}
      </div>
    </div>
  );
}
