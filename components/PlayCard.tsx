import { CardType } from "@/types/CardType";
import Image from "next/image";

export default function PlayCard({ Card }: { Card: CardType }) {
  const colors = getColor(Card.color_identity ?? []);

  return (
    <div className="bg-black text-black rounded-lg p-3 relative flex flex-col gap-1 aspect-[63/88] h-full z-10">
      <div
        className={`p-2 ${colors.bg} rounded-t absolute top-2 left-2 right-2 bottom-10 rounded-b-4xl z-11`}
      ></div>
      <div
        className={`${colors.bg} ${colors.border} border-3 z-12 m-1 absolute top-3 left-3 right-3 bottom-6 flex flex-col`}
      >
        <div
          className={`flex justify-between items-center px-1 rounded ${colors.bgText} border-2 ${colors.border}`}
        >
          <div className="font-matrix-bold">{Card.name}</div>
          <div className="text-xs">{Card.mana_cost}</div>
        </div>
        <div className=" relative h-1/2">
          <Image
            src={
              Card.image_uris?.art_crop ||
              Card.image_uris?.normal ||
              Card.image ||
              ""
            }
            alt={Card.name}
            fill
            className="object-cover"
          />
        </div>
        <div
          className={`flex justify-between items-center  ${colors.bgText} px-1 rounded ${colors.border} border-2`}
        >
          <div className="font-matrix-bold">{Card.type_line}</div>
        </div>
        <div className={`flex flex-col gap-2 px-2 py-3 rounded ${colors.bgText} flex-1`}>
          <div className="text-xs">{Card.oracle_text}</div>
          <div className="text-xs italic">{Card.flavor_text}</div>
        </div>
        {/* <div>{Card.set}</div> */}
        {/* <div>{Card.set_name}</div> */}
        {/* <div>{Card.rarity}</div>
      <div>{Card.color_identity?.join(", ")}</div>
      <div>{Card.layout}</div>
      <div>{Card.cmc}</div>
      <div>{Card.security_stamp}</div> */}
        {/* <div>{Card.artist}</div> */}
        {/* <div>{Card.keywords}</div> */}
        {/* <div>{Card.layout}</div> */}
      </div>
      {Card.power && Card.toughness && (
        <div
          className={`flex gap-1 items-center text-xs font-bold absolute bottom-4 right-4 ${colors.bg}  py-1 px-3 rounded-edge z-13`}
        >
          <div>{Card.power || ""}</div>
          <div>/</div>
          <div>{Card.toughness || ""}</div>
        </div>
      )}
    </div>
  );
}

//create function to get the correct color depending on the color identity
const getColor = (
  colorIdentity: string[]
): { bg: string; bgText: string; border: string; text: string } => {
  if (colorIdentity.length > 1) {
    return {
      bg: "bg-amber-800",
      bgText: "bg-amber-100/50",
      border: "border-amber-800",
      text: "text-amber-100",
    };
  }
  switch (colorIdentity[0]) {
    case "W":
      return {
        bg: "bg-white",
        bgText: "bg-gray-900/50",
        border: "border-gray-300",
        text: "text-gray-900",
      };
    case "U":
      return {
        bg: "bg-blue-500",
        bgText: "bg-blue-100/50",
        border: "border-blue-400",
        text: "text-blue-100",
      };
    case "B":
      return {
        bg: "bg-gray-600",
        bgText: "bg-gray-300",
        border: "border-gray-800",
        text: "text-gray-900",
      };
    case "R":
      return {
        bg: "bg-red-500",
        bgText: "bg-red-100/50",
        border: "border-red-400",
        text: "text-red-100",
      };
    case "G":
      return {
        bg: "bg-[#a6c997]",
        bgText: "bg-gray-300/50",
        border: "border-green-800",
        text: "text-gray-900",
      };
    default:
      return {
        bg: "bg-gray-500",
        bgText: "bg-gray-900/50",
        border: "border-gray-400",
        text: "text-white",
      };
  }
};
// name,
// manaCost,
// artCrop,
// typeLine,
// oracleText,
// power,
// toughness,
// set,
// setName,
// rarity,
// flavorText,
// artist,
// keywords,
// layout
