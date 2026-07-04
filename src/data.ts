import { MenuItem, Review, GalleryItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // --- STARTERS ---
  {
    id: 'st-1',
    name: 'Drum Stick Plate',
    description: 'Crispy chicken drumsticks infused with traditional spices, fried to a golden glaze.',
    category: 'starters',
    price: 2000,
    icon: 'drumstick'
  },
  {
    id: 'st-2',
    name: 'Dhaka Chicken',
    description: 'Premium sesame-crusted deep-fried crispy chicken breast strips with spices.',
    category: 'starters',
    price: 1200,
    icon: 'chicken'
  },
  {
    id: 'st-3',
    name: 'Finger Chicken',
    description: 'Tender chicken strips lightly breaded and seasoned, perfect for dipping.',
    category: 'starters',
    price: 1200,
    icon: 'chicken'
  },
  {
    id: 'st-4',
    name: 'Coconut Chicken',
    description: 'Crispy shredded coconut coated chicken bites served with a sweet dipping glaze.',
    category: 'starters',
    price: 1200,
    quantity: '8 Pcs',
    icon: 'chicken'
  },
  {
    id: 'st-5',
    name: 'Chicken Tanbura',
    description: 'Japanese-inspired crispy-battered tempura chicken served with gourmet sauce.',
    category: 'starters',
    price: 1000,
    quantity: '8 Pcs',
    icon: 'chicken'
  },
  {
    id: 'st-6',
    name: 'Spring Roll',
    description: 'Delicately rolled thin pastries stuffed with savory sautéed vegetables and minced chicken.',
    category: 'starters',
    price: 1200,
    quantity: '3 Pcs',
    isBestseller: true,
    icon: 'roll'
  },
  {
    id: 'st-7',
    name: 'Chicken Daboo',
    description: 'A traditional delicacy of sesame and garlic seasoned fried chicken cubes.',
    category: 'starters',
    price: 1500,
    icon: 'chicken'
  },
  {
    id: 'st-8',
    name: 'Chicken Toast',
    description: 'Crisp golden toast topped with a rich layer of minced seasoned chicken.',
    category: 'starters',
    price: 800,
    icon: 'toast'
  },
  {
    id: 'st-9',
    name: 'Chicken Garlic Toast',
    description: 'Slices of crispy toast topped with garlic-herb chicken spread.',
    category: 'starters',
    price: 800,
    icon: 'toast'
  },
  {
    id: 'st-10',
    name: 'Prawn Toast',
    description: 'Luxury toast layered with smooth savory minced prawns and golden sesame seeds.',
    category: 'starters',
    price: 1000,
    icon: 'shrimp'
  },
  {
    id: 'st-11',
    name: 'Prawn Almond Toast',
    description: 'Savory toast topped with minced prawns and roasted slivered almonds for maximum crunch.',
    category: 'starters',
    price: 1200,
    icon: 'shrimp'
  },
  {
    id: 'st-12',
    name: 'Chicken Almond Toast',
    description: 'Golden toast smothered in savory chicken mix and toasted almonds.',
    category: 'starters',
    price: 1000,
    icon: 'toast'
  },
  {
    id: 'st-13',
    name: 'Tail Prawn',
    description: 'Exquisite butterfly prawns deep-fried to absolute perfection.',
    category: 'starters',
    price: 1500,
    icon: 'shrimp'
  },
  {
    id: 'st-14',
    name: 'Jamboo Tail Prawn',
    description: 'King prawns with original tail, seasoned and fried in light, airy batter.',
    category: 'starters',
    price: 2000,
    icon: 'shrimp'
  },
  {
    id: 'st-15',
    name: 'Dhaka Tail Prawn',
    description: 'Gourmet tail prawns crusted with premium sesame seeds in traditional Dhaka style.',
    category: 'starters',
    price: 2000,
    icon: 'shrimp'
  },
  {
    id: 'st-16',
    name: 'Crispy Jamboo Prawn',
    description: 'Jumbo prawns tossed in a crispy tempura crust with rich Asian herbs.',
    category: 'starters',
    price: 2000,
    icon: 'shrimp'
  },
  {
    id: 'st-17',
    name: 'Prawn Chili Dry',
    description: 'Fiery dry-sautéed prawns with fresh green chilies, onions, and Asian spices.',
    category: 'starters',
    price: 2000,
    icon: 'shrimp'
  },
  {
    id: 'st-18',
    name: 'Dhaka Fish',
    description: 'Premium sesame seed crusted crispy fried fish fillets, Dhaka style.',
    category: 'starters',
    price: 1500,
    icon: 'fish'
  },
  {
    id: 'st-19',
    name: 'Hony Wings',
    description: 'Crispy wings tossed in a rich, sweet and savory glazed honey glaze.',
    category: 'starters',
    price: 1200,
    quantity: '12 Pcs',
    icon: 'wings'
  },
  {
    id: 'st-20',
    name: 'Fry Wings',
    description: 'Golden, crispy, classically seasoned chicken wings.',
    category: 'starters',
    price: 1000,
    quantity: '12 Pcs',
    icon: 'wings'
  },
  {
    id: 'st-21',
    name: 'Dhaka Wings',
    description: 'Crispy wings crusted with roasted sesame seeds, cooked to perfection.',
    category: 'starters',
    price: 1000,
    quantity: '12 Pcs',
    icon: 'wings'
  },
  {
    id: 'st-22',
    name: 'Fry Fish',
    description: 'Exquisite crisp golden battered fish fillets served with gourmet tartar-infused style.',
    category: 'starters',
    price: 1500,
    quantity: '3 Pcs',
    icon: 'fish'
  },

  // --- SOUPS ---
  {
    id: 'sp-1',
    name: 'Special Hinsoy Soup',
    description: 'Our legendary house soup loaded with prawns, chicken, mushrooms, and exotic herbs.',
    category: 'soups',
    price: 1500,
    prices: { half: 800, full: 1500 },
    icon: 'soup'
  },
  {
    id: 'sp-2',
    name: 'Chicken Mushroom Egg Flower Soup',
    description: 'A delicate clear broth with sliced fresh mushrooms, velveted chicken, and wispy egg drops.',
    category: 'soups',
    price: 1100,
    prices: { half: 550, full: 1100 },
    icon: 'soup'
  },
  {
    id: 'sp-3',
    name: 'Chicken Corn Soup',
    description: 'Classic velvety creamed corn broth with shredded chicken and wispy egg flower.',
    category: 'soups',
    price: 1000,
    prices: { half: 550, full: 1000 },
    isBestseller: true,
    icon: 'soup'
  },
  {
    id: 'sp-4',
    name: 'Chicken Hot & Sour Soup',
    description: 'Rich, spicy, and tangy broth containing shredded chicken, wood ear mushrooms, and tofu.',
    category: 'soups',
    price: 1000,
    prices: { half: 550, full: 1000 },
    icon: 'soup'
  },
  {
    id: 'sp-5',
    name: 'Special Hot & Sour Soup',
    description: 'Our deluxe version of hot & sour soup with extra premium toppings of prawns and chicken.',
    category: 'soups',
    price: 1200,
    prices: { half: 600, full: 1200 },
    icon: 'soup'
  },
  {
    id: 'sp-6',
    name: 'Prawn Hot & Sour Soup',
    description: 'Tantalizing hot and sour broth featuring plump, fresh prawns and vegetables.',
    category: 'soups',
    price: 1400,
    prices: { half: 750, full: 1400 },
    icon: 'soup'
  },
  {
    id: 'sp-7',
    name: '19 B Soup',
    description: 'A traditional dense, highly seasoned soup filled with chicken, prawns, black mushroom, and lemon.',
    category: 'soups',
    price: 1500,
    prices: { half: 800, full: 1500 },
    icon: 'soup'
  },
  {
    id: 'sp-8',
    name: 'Thai Egg Flower Soup',
    description: 'Light and fragrant Thai-inspired clear chicken soup garnished with velvety egg flower.',
    category: 'soups',
    price: 1100,
    prices: { half: 600, full: 1100 },
    icon: 'soup'
  },
  {
    id: 'sp-9',
    name: 'Royle Style Soup',
    description: 'Rich and luxurious broth fit for royalty, featuring a blend of seafood and choice chicken.',
    category: 'soups',
    price: 1200,
    prices: { half: 750, full: 1200 },
    icon: 'soup'
  },
  {
    id: 'sp-10',
    name: 'Almond Soup',
    description: 'Silky, aromatic white chicken soup infused with the rich, nutty flavour of premium almonds.',
    category: 'soups',
    price: 1100,
    prices: { half: 600, full: 1100 },
    icon: 'soup'
  },
  {
    id: 'sp-11',
    name: 'Vegetable Soup',
    description: 'Clear, light vegetable broth filled with freshly shredded seasonal organic vegetables.',
    category: 'soups',
    price: 1000,
    prices: { half: 550, full: 1000 },
    icon: 'soup'
  },
  {
    id: 'sp-12',
    name: 'Chicken Noodles Soup',
    description: 'Comforting clear chicken broth loaded with freshly pulled noodles and soft vegetables.',
    category: 'soups',
    price: 1000,
    prices: { half: 550, full: 1000 },
    icon: 'soup'
  },
  {
    id: 'sp-13',
    name: 'Seswan Red Soup',
    description: 'Fiery crimson-red Szechuan-style spicy soup packed with hot oils, garlic, chicken, and scallions.',
    category: 'soups',
    price: 1200,
    prices: { half: 600, full: 1200 },
    icon: 'soup'
  },

  // --- CHICKEN GRAVY ---
  {
    id: 'cg-1',
    name: 'Chicken Manchurian',
    description: 'Tender wok-tossed chicken cubes in our signature velvety sweet, sour, and mildly spicy red gravy.',
    category: 'chicken_gravy',
    price: 1350,
    isBestseller: true,
    isChefRecommended: true,
    icon: 'bowl'
  },
  {
    id: 'cg-2',
    name: 'Chicken Shashlik',
    description: 'Skewered chicken cubes, bell peppers, and onions simmered in a luscious sweet-and-sour glaze.',
    category: 'chicken_gravy',
    price: 1300,
    icon: 'bowl'
  },
  {
    id: 'cg-3',
    name: 'Black Pepper Chicken',
    description: 'Stir-fried sliced chicken with bell peppers and onions in a rich, coarsely crushed black pepper sauce.',
    category: 'chicken_gravy',
    price: 1400,
    icon: 'bowl'
  },
  {
    id: 'cg-4',
    name: 'Garlic Chicken',
    description: 'A classic wok dish with juicy chicken pieces smothered in a deeply aromatic roasted garlic gravy.',
    category: 'chicken_gravy',
    price: 1300,
    icon: 'bowl'
  },
  {
    id: 'cg-5',
    name: 'Szechuan Chicken',
    description: 'Wok-fired chicken with dried red chilies, Szechuan peppercorns, and seasonal vegetables in spicy chili sauce.',
    category: 'chicken_gravy',
    price: 1400,
    icon: 'bowl'
  },
  {
    id: 'cg-6',
    name: 'Sweet & Sour Chicken',
    description: 'Crispy fried chicken breast slices tossed with pineapples, peppers, and onions in dynamic sweet & sour glaze.',
    category: 'chicken_gravy',
    price: 1350,
    icon: 'bowl'
  },
  {
    id: 'cg-7',
    name: 'Ginger Chicken',
    description: 'Sautéed chicken strips tossed in a fragrant, warming fresh ginger root and scallion glaze.',
    category: 'chicken_gravy',
    price: 1300,
    icon: 'bowl'
  },

  // --- PRAWN GRAVY ---
  {
    id: 'pg-1',
    name: 'Prawns Manchurian',
    description: 'Succulent fresh king prawns simmered in our sweet, tangy, garlic-rich Manchurian sauce.',
    category: 'prawn_gravy',
    price: 1800,
    isBestseller: true,
    icon: 'shrimp'
  },
  {
    id: 'pg-2',
    name: 'Prawn Shashlik',
    description: 'Gourmet prawns, fresh bell peppers, tomato, and onions in skewered wok sauce.',
    category: 'prawn_gravy',
    price: 1800,
    icon: 'shrimp'
  },
  {
    id: 'pg-3',
    name: 'Szechuan Prawn',
    description: 'Fiery jumbo prawns cooked in a traditional robust chili and Szechuan peppercorn paste.',
    category: 'prawn_gravy',
    price: 1950,
    icon: 'shrimp'
  },
  {
    id: 'pg-4',
    name: 'Prawn Garlic Sauce',
    description: 'A luxurious dish featuring succulent sautéed prawns bathed in a rich, buttery garlic cream sauce.',
    category: 'prawn_gravy',
    price: 1900,
    icon: 'shrimp'
  },
  {
    id: 'pg-5',
    name: 'Prawn Chili Onion',
    description: 'Stir-fried premium prawns with green chilies, sweet spring onions, and a touch of soy glaze.',
    category: 'prawn_gravy',
    price: 1850,
    icon: 'shrimp'
  },

  // --- NOODLES 🍜 ---
  {
    id: 'nd-1',
    name: 'Special Chowmin',
    description: 'Our ultra-premium house specialty noodles. Silky hand-pulled noodles stir-fried with chicken, premium prawns, fresh crisp vegetables, and our secret chef-blend spice seasoning.',
    category: 'noodles',
    price: 1400,
    prices: { chicken: 1200, prawn: 1500 },
    isBestseller: true,
    isChefRecommended: true,
    isFanFavorite: true,
    icon: 'noodles'
  },
  {
    id: 'nd-2',
    name: 'Chicken Chowmin',
    description: 'Wok-tossed stir-fried noodles with fresh marinated shredded chicken strips, cabbage, carrots, and savory sauces.',
    category: 'noodles',
    price: 1100,
    prices: { chicken: 1100, prawn: 1400 },
    isFanFavorite: true,
    icon: 'noodles'
  },
  {
    id: 'nd-3',
    name: 'Vegetables Chowmin',
    description: 'Premium soft wheat noodles tossed on extreme wok fire with crisp organic bell peppers, carrots, spring onions, and premium light soy.',
    category: 'noodles',
    price: 900,
    prices: { chicken: 900, prawn: 1200 },
    isFanFavorite: true,
    icon: 'noodles'
  },
  {
    id: 'nd-4',
    name: 'Chicken Thai Chowmin',
    description: 'Exotic Thai-style noodles seasoned with fresh basil, crushed roasted peanuts, spicy sweet chili, and wok-seared chicken.',
    category: 'noodles',
    price: 1250,
    prices: { chicken: 1250, prawn: 1550 },
    isFanFavorite: true,
    icon: 'noodles'
  },
  {
    id: 'nd-5',
    name: 'American Chop Suey',
    description: 'Crispy deep-fried golden noodle nest topped with a sweet, pineapple-infused glazed chicken and vegetable sauce with a sunny-side egg crown.',
    category: 'noodles',
    price: 1300,
    prices: { chicken: 1300, prawn: 1600 },
    icon: 'chop_suey'
  },
  {
    id: 'nd-6',
    name: 'Chicken Hinsoy Chop Suey',
    description: 'Crispy noodle bed doused in a rich, savory dark soy garlic gravy with sliced velvet chicken, mushroom, and broccoli.',
    category: 'noodles',
    price: 1300,
    prices: { chicken: 1300, prawn: 1600 },
    icon: 'chop_suey'
  },
  {
    id: 'nd-7',
    name: 'Special Chop Suey',
    description: 'The ultimate chop suey loaded with chicken, prawn chunks, mushrooms, baby corn, and egg.',
    category: 'noodles',
    price: 1450,
    prices: { chicken: 1450, prawn: 1750 },
    icon: 'chop_suey'
  },
  {
    id: 'nd-8',
    name: 'Vegetables Chop Suey',
    description: 'Crispy noodles topped with a dense savory white sauce packed with fresh, crisp garden-fresh organic vegetables.',
    category: 'noodles',
    price: 1100,
    prices: { chicken: 1100, prawn: 1400 },
    icon: 'chop_suey'
  },

  // --- RICE ---
  {
    id: 'rc-1',
    name: 'Hinsoy Special Rice',
    description: 'Our luxurious signature fried rice doused in rich dark sauces, garlic, chicken chunks, prawns, and egg scrambles.',
    category: 'rice',
    price: 1300,
    prices: { half: 700, full: 1300 },
    icon: 'rice'
  },
  {
    id: 'rc-2',
    name: 'Chicken Fried Rice',
    description: 'Fragrant Basmati rice wok-tossed with marinated minced chicken, sweet green peas, carrots, and egg ribbons.',
    category: 'rice',
    price: 1100,
    prices: { half: 600, full: 1100 },
    icon: 'rice'
  },
  {
    id: 'rc-3',
    name: 'Egg Fried Rice',
    description: 'Simple and elegant wok-seared rice with fluffy egg bits, fresh scallion, and a hint of sesame oil.',
    category: 'rice',
    price: 900,
    prices: { half: 500, full: 900 },
    icon: 'rice'
  },
  {
    id: 'rc-4',
    name: 'Vegetables Rice',
    description: 'Wok-fired seasoned fluffy rice packed with diced garden carrots, peas, and green onion stalks.',
    category: 'rice',
    price: 900,
    prices: { half: 500, full: 900 },
    icon: 'rice'
  },
  {
    id: 'rc-5',
    name: 'Chicken Masala Rice',
    description: 'A spicy fusion fried rice seasoned with aromatic local Pakistani-Chinese hot spices, chicken, and chilies.',
    category: 'rice',
    price: 1200,
    prices: { half: 650, full: 1200 },
    icon: 'rice'
  },
  {
    id: 'rc-6',
    name: 'Singapori Rice',
    description: 'Luxurious layers of egg fried rice topped with spicy stir-fried chicken, bell peppers, and noodles, drizzled with sweet garlic mayo-chili sauce.',
    category: 'rice',
    price: 1500,
    prices: { half: 800, full: 1500 },
    isBestseller: true,
    icon: 'rice'
  },
  {
    id: 'rc-7',
    name: 'Prawn Rice',
    description: 'Aromatic seasoned fried rice loaded with lots of wok-seared premium fresh prawns.',
    category: 'rice',
    price: 1500,
    prices: { half: 800, full: 1500 },
    icon: 'rice'
  }
];

export const BEST_SELLERS = MENU_ITEMS.filter(item => item.isBestseller);

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Ahmad Butt',
    rating: 5,
    comment: 'The best Chinese food experience in Gujranwala. The Special Chowmin is absolutely incredible and authentic!',
    date: 'June 28, 2026',
    avatar: 'AB'
  },
  {
    id: 'rev-2',
    name: 'Zainab Fatima',
    rating: 5,
    comment: 'Luxury ambiance and amazing taste. We ordered the Chicken Manchurian and Singapori Rice, both were outstanding.',
    date: 'June 30, 2026',
    avatar: 'ZF'
  },
  {
    id: 'rev-3',
    name: 'Kamran Malik',
    rating: 5,
    comment: 'Fast service and unforgettable flavors. Every single starter we ordered, especially the Dhaka Chicken, was super crisp.',
    date: 'July 2, 2026',
    avatar: 'KM'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'gal-1', title: 'Special Chowmin', category: 'Noodles / Chowmin', illustrationType: 'noodles' },
  { id: 'gal-2', title: 'Chicken Manchurian', category: 'Manchurian', illustrationType: 'manchurian' },
  { id: 'gal-3', title: '19 B Soup', category: 'Soups', illustrationType: 'soup' },
  { id: 'gal-4', title: 'Chicken Spring Roll', category: 'Spring Rolls', illustrationType: 'spring_roll' },
  { id: 'gal-5', title: 'Singapori Rice', category: 'Fried Rice', illustrationType: 'rice' },
  { id: 'gal-6', title: 'Dhaka Tail Prawns', category: 'Prawns', illustrationType: 'prawns' },
  { id: 'gal-7', title: 'Crispy Jumbo Prawns', category: 'Seafood', illustrationType: 'seafood' },
  { id: 'gal-8', title: 'Royal Feast Platter', category: 'Chinese Platters', illustrationType: 'platter' }
];
