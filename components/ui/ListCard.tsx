"use client";

import Image from "next/image";
import { CardType } from "@/types/CardType";
import React from "react";

interface ListCardProps {
  card: CardType;
}

export default function ListCard({ card }: ListCardProps): React.ReactElement {
  return (
    <div
      key={card.id}
      className="flex items-center bg-white shadow-sm rounded-lg overflow-hidden h-24"
    >
      <div className="relative w-32 h-full flex-shrink-0">
        <Image
          src={
            card.image_uris?.art_crop ||
            card.image_uris?.normal ||
            card.image ||
            ""
          }
          alt={card.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 px-4 flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-sm truncate">{card.name}</h2>
          <p className="text-xs text-gray-600 truncate">{card.mana_cost}</p>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-xs font-medium transition-colors ml-2 flex-shrink-0">
          Play
        </button>
      </div>
    </div>
  );
}
