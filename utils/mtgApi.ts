import { CardType } from "@/types/CardType";

const MTG_API_BASE = 'https://api.scryfall.com';

export interface MTGCard {
  // Core identifiers
  id: string;
  name: string;
  object: string;
  
  // Mana and casting
  mana_cost?: string;
  cmc?: number;
  colors?: string[];
  color_identity?: string[];
  
  // Card characteristics
  type_line?: string;
  oracle_text?: string;
  power?: string;
  toughness?: string;
  loyalty?: string;
  defense?: string;
  
  // Set information
  set?: string;
  set_name?: string;
  collector_number?: string;
  rarity?: string;
  
  // Visual elements
  image_uris?: {
    small?: string;
    normal?: string;
    large?: string;
    png?: string;
    art_crop?: string;
    border_crop?: string;
  };
  illustration_id?: string;
  artist?: string;
  flavor_text?: string;
  
  // Card properties
  keywords?: string[];
  frame?: string;
  frame_effects?: string[];
  full_art?: boolean;
  textless?: boolean;
  booster?: boolean;
  story_spotlight?: boolean;
  
  // Legality and availability
  legalities?: { [format: string]: string };
  reserved?: boolean;
  
  // Pricing
  prices?: {
    usd?: string;
    usd_foil?: string;
    eur?: string;
    tix?: string;
  };
  
  // Related resources
  related_uris?: {
    gatherer?: string;
    tcgplayer_decks?: string;
    edhrec?: string;
    mtgtop8?: string;
  };
  
  // Multifaced cards
  card_faces?: {
    object?: string;
    name?: string;
    mana_cost?: string;
    type_line?: string;
    oracle_text?: string;
    colors?: string[];
    power?: string;
    toughness?: string;
    loyalty?: string;
    defense?: string;
    flavor_text?: string;
    artist?: string;
    illustration_id?: string;
    image_uris?: {
      small?: string;
      normal?: string;
      large?: string;
      png?: string;
      art_crop?: string;
      border_crop?: string;
    };
  }[];
  
  // Related cards
  all_parts?: {
    object?: string;
    id?: string;
    component?: string;
    name?: string;
    type_line?: string;
    uri?: string;
  }[];
  
  // Rankings and popularity
  edhrec_rank?: number;
  penny_rank?: number;
  
  // Preview information
  preview?: {
    source?: string;
    source_uri?: string;
    previewed_at?: string;
  };
  
  // Additional metadata
  lang?: string;
  released_at?: string;
  uri?: string;
  scryfall_uri?: string;
  layout?: string;
  highres_image?: boolean;
  image_status?: string;
  oversized?: boolean;
  promo?: boolean;
  reprint?: boolean;
  variation?: boolean;
  set_id?: string;
  set_uri?: string;
  set_search_uri?: string;
  scryfall_set_uri?: string;
  prints_search_uri?: string;
  digital?: boolean;
  card_back_id?: string;
  artist_ids?: string[];
  border_color?: string;
  security_stamp?: string;
  produced_mana?: string[];
}

export interface MTGSearchResponse {
  data: MTGCard[];
  has_more: boolean;
  next_page?: string;
}

export async function searchCardsBySet(setCode: string): Promise<CardType[]> {
  try {
    const response = await fetch(`${MTG_API_BASE}/cards/search?q=set:${setCode}&order=name`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch cards: ${response.statusText}`);
    }
    
    const data: MTGSearchResponse = await response.json();
    
    return data.data.map(transformMTGCard);
  } catch (error) {
    console.error('Error searching cards:', error);
    throw error;
  }
}

export async function searchCards(query: string): Promise<CardType[]> {
  try {
    const response = await fetch(`${MTG_API_BASE}/cards/search?q=${encodeURIComponent(query)}&order=name`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch cards: ${response.statusText}`);
    }
    
    const data: MTGSearchResponse = await response.json();
    
    return data.data.map(transformMTGCard);
  } catch (error) {
    console.error('Error searching cards:', error);
    throw error;
  }
}

function transformMTGCard(mtgCard: MTGCard): CardType {
  return {
    // Core identifiers
    id: mtgCard.id,
    name: mtgCard.name,
    object: mtgCard.object,
    
    // Mana and casting
    mana_cost: mtgCard.mana_cost,
    cmc: mtgCard.cmc,
    colors: mtgCard.colors,
    color_identity: mtgCard.color_identity,
    
    // Card characteristics
    type_line: mtgCard.type_line,
    oracle_text: mtgCard.oracle_text,
    power: mtgCard.power,
    toughness: mtgCard.toughness,
    loyalty: mtgCard.loyalty,
    defense: mtgCard.defense,
    
    // Set information
    set: mtgCard.set,
    set_name: mtgCard.set_name,
    collector_number: mtgCard.collector_number,
    rarity: mtgCard.rarity,
    
    // Visual elements
    image_uris: mtgCard.image_uris,
    image: mtgCard.image_uris?.normal || mtgCard.image_uris?.small || '',
    illustration_id: mtgCard.illustration_id,
    artist: mtgCard.artist,
    flavor_text: mtgCard.flavor_text,
    
    // Card properties
    keywords: mtgCard.keywords,
    frame: mtgCard.frame,
    frame_effects: mtgCard.frame_effects,
    full_art: mtgCard.full_art,
    textless: mtgCard.textless,
    booster: mtgCard.booster,
    story_spotlight: mtgCard.story_spotlight,
    
    // Legality and availability
    legalities: mtgCard.legalities,
    reserved: mtgCard.reserved,
    
    // Pricing
    prices: mtgCard.prices,
    
    // Related resources
    related_uris: mtgCard.related_uris,
    
    // Multifaced cards
    card_faces: mtgCard.card_faces,
    
    // Related cards
    all_parts: mtgCard.all_parts,
    
    // Rankings and popularity
    edhrec_rank: mtgCard.edhrec_rank,
    penny_rank: mtgCard.penny_rank,
    
    // Preview information
    preview: mtgCard.preview,
    
    // Additional metadata
    lang: mtgCard.lang,
    released_at: mtgCard.released_at,
    uri: mtgCard.uri,
    scryfall_uri: mtgCard.scryfall_uri,
    layout: mtgCard.layout,
    highres_image: mtgCard.highres_image,
    image_status: mtgCard.image_status,
    oversized: mtgCard.oversized,
    promo: mtgCard.promo,
    reprint: mtgCard.reprint,
    variation: mtgCard.variation,
    set_id: mtgCard.set_id,
    set_uri: mtgCard.set_uri,
    set_search_uri: mtgCard.set_search_uri,
    scryfall_set_uri: mtgCard.scryfall_set_uri,
    prints_search_uri: mtgCard.prints_search_uri,
    digital: mtgCard.digital,
    card_back_id: mtgCard.card_back_id,
    artist_ids: mtgCard.artist_ids,
    border_color: mtgCard.border_color,
    security_stamp: mtgCard.security_stamp,
    produced_mana: mtgCard.produced_mana,
  };
}
