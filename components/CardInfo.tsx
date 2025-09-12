import { CardType } from "@/types/CardType";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface CardInfoProps {
    card: CardType;
}

export default function CardInfo({ card }: CardInfoProps) {
    const imageUrl = card.image_uris?.normal || card.image_uris?.large || card.image || '';
    
    return (
        <Card className="max-w-sm">
            {/* Card Image */}
            {imageUrl && (
                <div className="p-4 pb-0">
                    <div className="aspect-[488/680] relative">
                        <Image 
                            src={imageUrl} 
                            alt={card.name} 
                            fill
                            className="object-cover rounded"
                        />
                    </div>
                </div>
            )}
            
            <CardHeader className="pb-3">
                <CardTitle className="text-lg">{card.name}</CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-3">
                {/* Mana Cost */}
                {card.mana_cost && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Mana Cost:</span>
                        <Badge variant="outline">{card.mana_cost}</Badge>
                    </div>
                )}
                
                {/* Type Line */}
                {card.type_line && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Type:</span>
                        <span className="text-sm">{card.type_line}</span>
                    </div>
                )}
                
                {/* Power/Toughness */}
                {(card.power || card.toughness) && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">P/T:</span>
                        <Badge variant="secondary">
                            {card.power || '?'}/{card.toughness || '?'}
                        </Badge>
                    </div>
                )}
                
                {/* Loyalty */}
                {card.loyalty && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Loyalty:</span>
                        <Badge variant="secondary">{card.loyalty}</Badge>
                    </div>
                )}
                
                {/* Defense */}
                {card.defense && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Defense:</span>
                        <Badge variant="secondary">{card.defense}</Badge>
                    </div>
                )}
                
                <Separator />
                
                {/* Set Information */}
                {card.set_name && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Set:</span>
                        <Badge variant="outline">{card.set_name}</Badge>
                    </div>
                )}
                
                {/* Rarity */}
                {card.rarity && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Rarity:</span>
                        <Badge variant="default" className="capitalize">{card.rarity}</Badge>
                    </div>
                )}
                
                {/* Oracle Text */}
                {card.oracle_text && (
                    <div>
                        <span className="text-sm font-medium text-muted-foreground">Text:</span>
                        <p className="text-xs text-foreground mt-1 leading-relaxed">{card.oracle_text}</p>
                    </div>
                )}
                
                {/* Flavor Text */}
                {card.flavor_text && (
                    <div>
                        <span className="text-sm font-medium text-muted-foreground">Flavor:</span>
                        <p className="text-xs text-muted-foreground mt-1 italic leading-relaxed">{card.flavor_text}</p>
                    </div>
                )}
                
                {/* Artist */}
                {card.artist && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-muted-foreground">Artist:</span>
                        <span className="text-sm">{card.artist}</span>
                    </div>
                )}
                
                {/* Keywords */}
                {card.keywords && card.keywords.length > 0 && (
                    <div>
                        <span className="text-sm font-medium text-muted-foreground">Keywords:</span>
                        <div className="mt-2 flex flex-wrap gap-1">
                            {card.keywords.map((keyword, index) => (
                                <Badge key={index} variant="secondary" className="text-xs">
                                    {keyword}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}