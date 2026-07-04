export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: 'starters' | 'soups' | 'chicken_gravy' | 'prawn_gravy' | 'noodles' | 'rice';
  price: number; // For flat prices
  prices?: {
    half?: number;
    full?: number;
    chicken?: number;
    prawn?: number;
  }; // For multi-pricing like Half/Full or Chicken/Prawn
  isBestseller?: boolean;
  isChefRecommended?: boolean;
  isFanFavorite?: boolean;
  quantity?: string;
  icon?: string; // Icon name representation
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  illustrationType: 'noodles' | 'manchurian' | 'soup' | 'spring_roll' | 'rice' | 'prawns' | 'seafood' | 'platter';
}
