import { CardType } from "@/types/CardType";
import Image from "next/image";

interface CardProps {
  card: CardType;
  onClick?: () => void;
  isInCollection?: boolean;
}

export default function Card({
  card,
  onClick,
  isInCollection = false,
}: CardProps) {
  const imageUrl =
    card.image_uris?.normal || card.image_uris?.small || card.image || "";

  return (
    <div
      className="relative"
      //   className={`border border-gray-300 rounded-md p-1 w-full h-full cursor-pointer hover:shadow-lg transition-shadow ${
      //     isInCollection ? 'bg-orange-500 border-green-300' : 'bg-black'
      //   }`}
      onClick={onClick}
    >
      {isInCollection && (
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-black/60 z-10 rounded-md flex items-center justify-center transition-opacity duration-200 hover:opacity-100"></div>
      )}
      <div className="aspect-[488/680] relative mb-2">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={card.name}
            fill
            className="object-cover rounded"
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 rounded flex items-center justify-center text-gray-500 text-sm">
            No Image
          </div>
        )}
      </div>
      {/* <div className="text-xs">
        <div className="font-semibold truncate" title={card.name}>
          {card.name}
        </div>
        {card.set_name && (
          <div className="text-gray-600 truncate" title={card.set_name}>
            {card.set_name}
          </div>
        )}
        {card.mana_cost && (
          <div className="text-gray-500 truncate">
            {card.mana_cost}
          </div>
        )}
      </div> */}
    </div>
  );
}
