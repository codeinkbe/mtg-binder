interface CardType {
    // Core identifiers
    id: string;
    name: string;
    object: string; // "card"
    
    // Mana and casting
    mana_cost?: string;
    cmc?: number; // Converted mana cost
    colors?: string[]; // Card colors
    color_identity?: string[]; // Color identity
    
    // Card characteristics
    type_line?: string;
    oracle_text?: string;
    power?: string;
    toughness?: string;
    loyalty?: string;
    defense?: string;
    
    // Set information
    set?: string; // Set code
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
    image?: string; // fallback for our existing data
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
    lang?: string; // Language code
    released_at?: string; // Release date
    uri?: string; // API URI
    scryfall_uri?: string; // Scryfall page URI
    layout?: string; // Card layout type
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

export type { CardType };