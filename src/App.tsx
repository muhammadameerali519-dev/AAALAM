import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Phone,
  Clock,
  Star,
  Award,
  Sparkles,
  Menu,
  X,
  ArrowRight,
  Search,
  Compass,
  UtensilsCrossed,
  Volume2,
  VolumeX,
  Check,
  Instagram,
  Facebook
} from 'lucide-react';

// Modular Imports
import { MENU_ITEMS, BEST_SELLERS, REVIEWS, GALLERY_ITEMS } from './data';
import NoodleIllustration from './components/NoodleIllustration';
import MenuCard from './components/MenuCard';
import ChefDragonChat from './components/ChefDragonChat';
import WhatsAppFloat from './components/WhatsAppFloat';
import BuyNowNotification from './components/BuyNowNotification';
import GalleryIllustration from './components/GalleryIllustration';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');

  // Floating particles background state
  const [particles, setParticles] = useState<Array<{ id: number; left: number; top: number; delay: number; size: number }>>([]);

  useEffect(() => {
    // Generate slow floating luxury particles
    const generated = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 10,
      size: Math.random() * 3 + 1,
    }));
    setParticles(generated);
  }, []);

  // Filter menu items by active category & search query
  const filteredMenuItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const categories = [
    { id: 'all', label: 'All Specialties' },
    { id: 'starters', label: 'Starters' },
    { id: 'soups', label: 'Soups' },
    { id: 'chicken_gravy', label: 'Chicken Gravy' },
    { id: 'prawn_gravy', label: 'Prawn Gravy' },
    { id: 'noodles', label: 'Noodles' },
    { id: 'rice', label: 'Fragrant Rice' },
  ];

  return (
    <div className="relative min-h-screen bg-transparent text-[#e5e5e5] font-sans overflow-x-hidden selection:bg-gold selection:text-black">
      
      {/* Dynamic Ambient Luxury Noise / Particles Overlay */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gold/15"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            animate={{
              y: [-50, -250],
              opacity: [0, 0.7, 0],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* --- TOP BANNER SCROLLER --- */}
      <div className="relative z-50 bg-gradient-to-r from-gold-dark via-gold to-yellow-rich py-2 px-4 overflow-hidden shadow-lg border-b border-gold/20">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex gap-16 text-black font-serif font-black text-xs tracking-widest uppercase items-center">
            <span>Picking Chinese Food – Authentic Taste Near You</span>
            <span className="text-sm">✨</span>
            <span>Try Our Special Chowmin Today!</span>
            <span className="text-sm">🏮</span>
            <span>Premium Chinese & Asian Cuisine Crafted To Perfection</span>
            <span className="text-sm">✨</span>
            <span>Near Pizza Hut, Model Town, Gujranwala</span>
            <span className="text-sm">🔥</span>
            <span>Call us: +92 333 8181815</span>
          </div>
          <div className="flex gap-16 text-black font-serif font-black text-xs tracking-widest uppercase items-center ml-16">
            <span>Picking Chinese Food – Authentic Taste Near You</span>
            <span className="text-sm">✨</span>
            <span>Try Our Special Chowmin Today!</span>
            <span className="text-sm">🏮</span>
            <span>Premium Chinese & Asian Cuisine Crafted To Perfection</span>
            <span className="text-sm">✨</span>
            <span>Near Pizza Hut, Model Town, Gujranwala</span>
            <span className="text-sm">🔥</span>
            <span>Call us: +92 333 8181815</span>
          </div>
        </div>
      </div>

      {/* --- STICKY NAVIGATION BAR --- */}
      <nav className="sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-gold/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Elegant Luxury Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-xl bg-gradient-to-tr from-gold-dark to-gold flex items-center justify-center text-black font-extrabold shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                <span className="font-serif text-lg">P</span>
                <div className="absolute inset-0 rounded-xl border border-white/20 scale-95" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-black text-base tracking-widest text-white leading-none group-hover:text-gold transition-colors">
                  PICKING
                </span>
                <span className="font-mono text-[9px] text-gold tracking-[0.25em] uppercase leading-none mt-1">
                  CHINESE FOOD
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Menu', href: '#menu' },
                { label: 'Best Sellers', href: '#bestsellers' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'Location', href: '#location' },
                { label: 'Contact', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-serif text-xs uppercase tracking-widest text-neutral-300 hover:text-gold transition-colors duration-200 relative py-1 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1.5px] bg-gold group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%20Chowmin."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-serif text-xs font-bold tracking-widest shadow-md transition-all hover:brightness-110 active:scale-95"
              >
                ORDER NOW
              </a>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gold-light hover:text-gold transition-colors cursor-pointer"
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-neutral-950 border-b border-gold/15"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                {[
                  { label: 'Home', href: '#home' },
                  { label: 'Menu', href: '#menu' },
                  { label: 'Best Sellers', href: '#bestsellers' },
                  { label: 'Gallery', href: '#gallery' },
                  { label: 'Reviews', href: '#reviews' },
                  { label: 'Location', href: '#location' },
                  { label: 'Contact', href: '#contact' }
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-sm uppercase tracking-widest text-neutral-300 hover:text-gold transition-colors py-1 border-b border-white/5"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="https://wa.me/923338181815"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-gold to-yellow-rich text-black font-serif text-xs font-bold tracking-widest"
                >
                  ORDER NOW VIA WHATSAPP
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* --- HERO SECTION --- */}
      <header id="home" className="relative min-h-[90vh] flex items-center justify-center py-16 md:py-24 overflow-visible z-10">
        <div className="absolute inset-0 z-0 bg-radial from-transparent via-[#050505] to-[#050505]" />
        
        {/* Cinematic Backdrop Gold Fog */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-gold/5 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Hero Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/30 self-center lg:self-start w-fit shadow-md"
              >
                <Sparkles className="w-4 h-4 text-yellow-rich animate-pulse" />
                <span className="font-mono text-[10px] tracking-widest text-gold font-bold uppercase">
                  FEATURING TODAY: SPECIAL CHOWMIN 🍜
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex flex-col gap-2"
              >
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-white leading-none">
                  PICKING <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-yellow-rich drop-shadow-sm">
                    CHINESE FOOD
                  </span>
                </h1>
                <p className="font-serif italic text-gold text-lg sm:text-xl tracking-widest mt-2">
                  "Authentic Taste Near You"
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-neutral-400 text-sm sm:text-base max-w-lg mx-auto lg:mx-0 leading-relaxed font-sans"
              >
                Indulge in a premium, world-class culinary journey. We serve authentic, gourmet Chinese Specialties & Asian Fusion crafted to absolute perfection with premium fresh ingredients in Gujranwala.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mt-4"
              >
                <a
                  href="#menu"
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-gold-dark via-gold to-yellow-rich text-black font-serif font-black text-xs tracking-widest shadow-xl hover:brightness-110 active:scale-95 transition-all duration-200"
                >
                  EXPLORE MENU
                </a>
                <a
                  href="https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%20food."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-3.5 rounded-xl border border-gold/40 hover:border-gold hover:bg-gold/5 text-gold-light hover:text-white font-serif text-xs tracking-widest transition-all duration-200"
                >
                  ORDER NOW
                </a>
              </motion.div>

              {/* Fine Print Specs */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 1 }}
                className="flex items-center justify-center lg:justify-start gap-8 mt-6 text-[10px] font-mono tracking-widest text-gold-light uppercase"
              >
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>12:00 PM - 12:00 AM</span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>GUJRANWALA</span>
                </div>
              </motion.div>

            </div>

            {/* Hero Right Content (3D Noodle Bowl) */}
            <div className="lg:col-span-5 relative w-full flex items-center justify-center">
              <NoodleIllustration />
            </div>

          </div>
        </div>
      </header>

      {/* --- BOTTOM FEATURED MENU RIBBON (Chef's Select) --- */}
      <div className="w-full bg-white/5 backdrop-blur-xl border-t border-b border-gold/25 flex flex-col md:flex-row px-6 md:px-12 py-8 gap-6 md:gap-8 items-center relative z-20">
        <div className="flex flex-col text-center md:text-left shrink-0">
          <span className="text-gold font-serif text-2xl tracking-wide">Chef's Select</span>
          <span className="text-white/40 text-[10px] uppercase tracking-widest font-mono">Popular This Hour</span>
        </div>
        
        {/* Menu Items Preview */}
        <div className="flex-grow flex gap-4 overflow-x-auto scrollbar-none py-1 w-full justify-start md:justify-center">
          
          <a
            href="https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%20Special%20Chowmin."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 w-64 h-28 bg-black/60 border border-gold/30 rounded-2xl p-4 flex gap-3 group hover:border-gold transition-colors duration-300"
          >
            <div className="w-16 h-16 bg-gold/10 rounded-full border border-gold/30 flex items-center justify-center text-gold group-hover:scale-110 transition-transform"><Sparkles className="w-6 h-6" /></div>
            <div className="flex flex-col justify-center text-left">
              <span className="text-xs font-bold text-gold-light group-hover:text-gold transition-colors">Special Chowmin</span>
              <span className="text-[10px] text-neutral-400 font-mono">Rs. 1200</span>
              <div className="mt-1 px-2 py-0.5 bg-red-600/20 border border-red-600/30 rounded text-[8px] text-red-400 w-fit uppercase font-mono font-bold tracking-wider">Fan Favorite</div>
            </div>
          </a>

          <a
            href="https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%2019%20B%20Soup."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 w-64 h-28 bg-black/60 border border-white/5 rounded-2xl p-4 flex gap-3 group hover:border-gold/50 transition-colors duration-300"
          >
            <div className="w-16 h-16 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:scale-110 transition-transform"><Award className="w-6 h-6" /></div>
            <div className="flex flex-col justify-center text-left">
              <span className="text-xs font-bold text-white/90 group-hover:text-gold transition-colors">19 B Soup</span>
              <span className="text-[10px] text-neutral-400 font-mono">Rs. 1500</span>
              <div className="mt-1 px-2 py-0.5 bg-gold/10 border border-gold/20 rounded text-[8px] text-gold w-fit uppercase font-mono font-semibold">Rich Broth</div>
            </div>
          </a>

          <a
            href="https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%20Dhaka%20Wings."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 w-64 h-28 bg-black/60 border border-white/5 rounded-2xl p-4 flex gap-3 group hover:border-gold/50 transition-colors duration-300"
          >
            <div className="w-16 h-16 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-gold group-hover:scale-110 transition-transform"><Star className="w-6 h-6" /></div>
            <div className="flex flex-col justify-center text-left">
              <span className="text-xs font-bold text-white/90 group-hover:text-gold transition-colors">Dhaka Wings</span>
              <span className="text-[10px] text-neutral-400 font-mono">Rs. 1000</span>
              <div className="mt-1 px-2 py-0.5 bg-gold/10 border border-gold/20 rounded text-[8px] text-gold w-fit uppercase font-mono font-semibold">Crispy Sesame</div>
            </div>
          </a>

        </div>

        <div className="text-center md:text-right shrink-0">
          <div className="flex items-center justify-center md:justify-end gap-1 mb-1 text-yellow-rich">
            <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
          </div>
          <p className="text-[9px] italic text-white/60 w-40 leading-relaxed mx-auto md:ml-auto">
            "The best Chinese food experience in Gujranwala."
          </p>
        </div>
      </div>

      {/* --- BEST SELLER BANNER SHOWCASE --- */}
      <section id="bestsellers" className="py-20 relative bg-neutral-950/40 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Title */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-1.5 text-gold text-xs font-mono tracking-widest uppercase">
              <Star className="w-3.5 h-3.5 fill-gold" />
              <span>THE ROYAL COLLECTION</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-black text-white tracking-tight">
              OUR CELEBRATED <span className="text-gold">BEST SELLERS</span>
            </h2>
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-2" />
            <p className="text-neutral-400 text-xs sm:text-sm">
              Highly revered and frequently ordered masterworks crafted under the precise supervision of our Head Chef.
            </p>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BEST_SELLERS.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

        </div>
      </section>

      {/* --- MENU EXPERIENCE SECTION --- */}
      <section id="menu" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Menu Title Block */}
          <div className="text-center max-w-3xl mx-auto mb-12 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-1.5 text-gold text-xs font-mono tracking-widest uppercase">
              <UtensilsCrossed className="w-3.5 h-3.5" />
              <span>PICKING IMPERIAL KITCHEN</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-black text-white tracking-tight">
              EXPLORE OUR <span className="text-gold">LUXURY MENU</span>
            </h2>
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-2" />
            <p className="text-neutral-400 text-xs sm:text-sm">
              From comforting appetizers to rich, wok-tossed gravies and noodles — explore the absolute peak of Asian culinary craft.
            </p>
          </div>

          {/* Search bar & Filter Navigation Box */}
          <div className="glass-panel rounded-2xl p-4 md:p-6 mb-12 max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search premium dish..."
                className="w-full bg-neutral-900/80 border border-gold/15 rounded-xl py-2 pl-9 pr-4 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
              />
              <Search className="w-4 h-4 text-gold/50 absolute left-3 top-2.5" />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-2.5 text-[10px] text-neutral-500 hover:text-white">Clear</button>
              )}
            </div>

            {/* Category selection count indicator */}
            <span className="text-[10px] font-mono tracking-widest text-neutral-400 uppercase">
              SHOWING <span className="text-gold font-bold">{filteredMenuItems.length}</span> MASTERPIECE(S)
            </span>
          </div>

          {/* Category Filter Horizontal Scroll Tabs */}
          <div className="flex overflow-x-auto gap-3 pb-6 scrollbar-none justify-start lg:justify-center px-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                }}
                className={`px-5 py-2.5 rounded-full border text-xs tracking-widest font-serif uppercase cursor-pointer whitespace-nowrap transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-gold-dark to-gold text-black border-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                    : 'bg-black/40 border-gold/20 hover:border-gold/60 text-gold-light'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Menu Items Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMenuItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <MenuCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredMenuItems.length === 0 && (
            <div className="text-center py-20 border border-dashed border-gold/15 rounded-2xl max-w-md mx-auto">
              <Search className="w-8 h-8 text-gold/45 mx-auto mb-2 animate-pulse" />
              <h3 className="font-serif text-white font-bold text-lg mt-4">NO SPECIALTIES FOUND</h3>
              <p className="text-xs text-neutral-500 mt-2 font-sans px-4">
                We apologize, honored guest. Our kitchen does not find any dish matching "{searchQuery}". Try searching for popular items like "Chowmin" or "Soup".
              </p>
            </div>
          )}

        </div>
      </section>

      {/* --- GALLERY SECTION --- */}
      <section id="gallery" className="py-24 relative bg-neutral-950/40 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-1.5 text-gold text-xs font-mono tracking-widest uppercase">
              <Compass className="w-3.5 h-3.5" />
              <span>THE IMPERIAL TABLE GALLERY</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-black text-white tracking-tight">
              CINEMATIC <span className="text-gold">ART EXHIBIT</span>
            </h2>
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-2" />
            <p className="text-neutral-400 text-xs sm:text-sm">
              Exquisite hand-crafted digital vector paintings illustrating the culinary form and design geometry of our food.
            </p>
          </div>

          {/* Animated Bento Art Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GALLERY_ITEMS.map((gal) => (
              <motion.div
                key={gal.id}
                whileHover={{ scale: 1.03, y: -5 }}
                className="relative aspect-square rounded-2xl bg-neutral-900/60 border border-gold/15 overflow-hidden group shadow-xl"
              >
                {/* SVG Illustration Container with cinematic hover zoom */}
                <div className="w-full h-full p-4 transition-transform duration-500 group-hover:scale-110">
                  <GalleryIllustration type={gal.illustrationType} />
                </div>

                {/* Glassmorphism Title Tag overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-[9px] font-mono tracking-widest text-gold uppercase">
                    {gal.category}
                  </span>
                  <h4 className="font-serif text-white font-bold text-sm tracking-wide mt-1 group-hover:text-gold transition-colors">
                    {gal.title}
                  </h4>
                </div>

                {/* Outer Glass Border Frame overlay */}
                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 rounded-2xl pointer-events-none transition-all duration-300" />
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* --- CUSTOMER TESTIMONIALS REVIEWS --- */}
      <section id="reviews" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 flex flex-col gap-3">
            <div className="flex items-center justify-center gap-1.5 text-gold text-xs font-mono tracking-widest uppercase">
              <Star className="w-3.5 h-3.5 fill-gold" />
              <span>REPUTED PATRON FEEDBACK</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-black text-white tracking-tight">
              HONORED <span className="text-gold">TESTIMONIALS</span>
            </h2>
            <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mt-2" />
            <p className="text-neutral-400 text-xs sm:text-sm">
              Read real verified stories of culinary satisfaction from high-end food connoisseurs in Gujranwala.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="glass-panel rounded-2xl p-8 relative flex flex-col justify-between h-full hover:border-gold/40 transition-colors duration-300"
              >
                {/* 5-Star rating */}
                <div className="flex items-center gap-1 mb-4 text-yellow-rich">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed italic font-sans mb-6">
                  "{rev.comment}"
                </p>

                <div className="flex items-center gap-3.5 pt-4 border-t border-gold/10">
                  <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center bg-black font-serif text-xs font-extrabold text-gold tracking-wider">
                    {rev.avatar}
                  </div>
                  <div>
                    <h4 className="font-serif text-white font-bold text-sm tracking-wide">
                      {rev.name}
                    </h4>
                    <span className="text-[10px] text-neutral-500 font-mono">
                      {rev.date}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* --- LOCATION MAP & LANDMARKS SECTION --- */}
      <section id="location" className="py-24 relative bg-neutral-950/40 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Info Col */}
            <div className="lg:col-span-5 flex flex-col gap-6 text-center lg:text-left">
              <div className="flex items-center justify-center lg:justify-start gap-1.5 text-gold text-xs font-mono tracking-widest uppercase">
                <MapPin className="w-3.5 h-3.5" />
                <span>PHYSICAL PATRON SALON</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                VISIT THE <br />
                <span className="text-gold">EMPEROR CONCOURSE</span>
              </h2>
              <div className="w-24 h-[1.5px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto lg:mx-0 mt-2" />
              <p className="text-neutral-300 text-sm leading-relaxed">
                We are physically nested at the heart of the prestigious Model Town Market in Gujranwala, Pakistan.
              </p>

              <div className="flex flex-col gap-4 mt-2 text-left bg-black/40 border border-gold/10 rounded-xl p-6">
                <div className="flex gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-white text-sm font-bold">Address</h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      Near Pizza Hut, Model Town Market, Gujranwala, Pakistan
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif text-white text-sm font-bold">WhatsApp Hotline</h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      +92 333 8181815
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Vector Map representation of Gujranwala Model Town */}
            <div className="lg:col-span-7 w-full aspect-video rounded-2xl border-2 border-gold/20 bg-black overflow-hidden relative flex items-center justify-center p-4 shadow-2xl">
              {/* Dynamic Interactive SVG styled Map */}
              <svg className="w-full h-full opacity-80" viewBox="0 0 800 400" fill="none">
                {/* Background Grid Lines */}
                <path d="M 0,50 L 800,50 M 0,150 L 800,150 M 0,250 L 800,250 M 0,350 L 800,350" stroke="#111" strokeWidth="1" />
                <path d="M 100,0 L 100,400 M 300,0 L 300,400 M 500,0 L 500,400 M 700,0 L 700,400" stroke="#111" strokeWidth="1" />
                
                {/* Abstract Road Paths (Guijranwala highway grid) */}
                <path d="M 50,0 Q 150,200 100,400" stroke="#222" strokeWidth="16" strokeLinecap="round" />
                <path d="M 0,200 L 800,200" stroke="#222" strokeWidth="24" />
                <path d="M 400,0 L 400,400" stroke="#222" strokeWidth="20" />
                <path d="M 200,80 L 600,320" stroke="#1a1a1a" strokeWidth="12" />

                {/* Central Circle of Model Town Market */}
                <circle cx="400" cy="200" r="85" fill="#050505" stroke="#D4AF37" strokeWidth="2" strokeDasharray="3,6" />
                <circle cx="400" cy="200" r="70" fill="#0f0f0f" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.4" />
                <text x="400" y="145" textAnchor="middle" fill="#D4AF37" fontSize="10" fontFamily="monospace" letterSpacing="2">MODEL TOWN MARKET</text>

                {/* Nearby Landmark: Pizza Hut */}
                <g transform="translate(480, 170)">
                  <rect x="-40" y="-12" width="80" height="24" rx="6" fill="#111" stroke="#444" strokeWidth="1" />
                  <text x="0" y="4" textAnchor="middle" fill="#666" fontSize="9" fontFamily="sans-serif">Pizza Hut</text>
                  <circle cx="-30" cy="0" r="3" fill="#E53E3E" />
                </g>

                {/* Picking Chinese Food Restaurant Highlight Location */}
                <g transform="translate(380, 210)">
                  {/* Glowing Pulse circles */}
                  <circle cx="0" cy="0" r="25" fill="#D4AF37" fillOpacity="0.1" className="animate-ping" />
                  <circle cx="0" cy="0" r="12" fill="#000" stroke="#D4AF37" strokeWidth="2" />
                  {/* Pin locator dot */}
                  <circle cx="0" cy="0" r="4" fill="#FFD700" />
                  
                  {/* Custom Pin Card Flag */}
                  <rect x="12" y="-35" width="135" height="42" rx="8" fill="#000" stroke="#D4AF37" strokeWidth="1.5" />
                  <text x="75" y="-22" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold" fontFamily="serif">PICKING CHINESE</text>
                  <text x="75" y="-10" textAnchor="middle" fill="#D4AF37" fontSize="8" fontFamily="monospace" letterSpacing="1">"AUTHENTIC TASTE"</text>
                </g>

                {/* Compass on Map */}
                <g transform="translate(720, 80)">
                  <circle cx="0" cy="0" r="30" fill="none" stroke="#222" strokeWidth="1" />
                  <line x1="0" y1="-25" x2="0" y2="25" stroke="#333" strokeWidth="1" />
                  <line x1="-25" y1="0" x2="25" y2="0" stroke="#333" strokeWidth="1" />
                  <polygon points="0,-25 6,0 -6,0" fill="#D4AF37" />
                  <polygon points="0,25 6,0 -6,0" fill="#111" stroke="#222" />
                  <text x="0" y="-28" textAnchor="middle" fill="#D4AF37" fontSize="8" fontFamily="sans-serif">N</text>
                </g>
              </svg>

              <div className="absolute bottom-4 left-4 px-4 py-2 rounded-xl bg-black/90 border border-gold/20 text-[10px] font-mono tracking-widest text-gold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>PICKING RESTAURANT LOBBY ONLINE</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- NEWSLETTER / CONTACT CONCIERGE --- */}
      <section id="contact" className="py-24 relative max-w-4xl mx-auto px-4 sm:px-6">
        <div className="glass-panel rounded-3xl p-8 md:p-12 text-center relative overflow-hidden gold-glow">
          {/* Decors */}
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-radial from-gold/10 to-transparent blur-2xl pointer-events-none" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-radial from-gold/10 to-transparent blur-2xl pointer-events-none" />

          <h3 className="font-serif text-3xl font-black text-white tracking-wide mb-2">
            IMPERIAL NEWSLETTER
          </h3>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-md mx-auto mb-8 font-sans">
            Subscribe to receive premium private invitations, bespoke recipes from Chef Dragon, and exclusive secret discounts.
          </p>

          <AnimatePresence mode="wait">
            {!newsletterSubscribed ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail.trim()) {
                    setNewsletterSubscribed(true);
                  }
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto items-center"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-neutral-900 border border-gold/20 rounded-xl px-4 py-3 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-all"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-serif font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:brightness-110 active:scale-95 whitespace-nowrap cursor-pointer"
                >
                  SUBSCRIBE
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="subscribed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 text-gold"
              >
                <div className="w-12 h-12 rounded-full border border-gold flex items-center justify-center bg-black">
                  <Check className="w-6 h-6 text-gold" />
                </div>
                <h4 className="font-serif font-bold text-lg text-white">CONGRATULATIONS</h4>
                <p className="text-xs text-neutral-400">
                  You are now enrolled in the Imperial Picking Circle. Please check your inbox for our welcoming gift.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-black py-16 border-t border-gold/20 relative z-10 overflow-hidden">
        
        {/* Decorative Golden Dragon Silhouette backdrop */}
        <div className="absolute right-0 bottom-0 text-[180px] leading-none text-gold/2 select-none pointer-events-none font-serif">
          🐉
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
            
            {/* Brand Logo Info */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold flex items-center justify-center text-black font-serif font-black text-lg shadow-lg">
                  P
                </div>
                <div>
                  <h3 className="font-serif font-black text-white text-sm tracking-widest leading-none">
                    PICKING CHINESE
                  </h3>
                  <span className="font-mono text-[9px] text-gold tracking-widest">
                    "AUTHENTIC TASTE"
                  </span>
                </div>
              </div>
              <p className="text-neutral-400 text-xs leading-relaxed font-sans mt-2">
                The apex of premium Chinese Specialties & Asian Fusion dining. Near Pizza Hut, Model Town, Gujranwala.
              </p>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <h4 className="font-serif text-white text-xs font-bold uppercase tracking-widest mb-4">
                THE PATRON MAP
              </h4>
              <ul className="flex flex-col gap-2.5 text-xs text-neutral-400">
                <li><a href="#home" className="hover:text-gold transition-colors">Hero Entry</a></li>
                <li><a href="#menu" className="hover:text-gold transition-colors">Specialty Menu</a></li>
                <li><a href="#bestsellers" className="hover:text-gold transition-colors">Best Sellers</a></li>
                <li><a href="#gallery" className="hover:text-gold transition-colors">Art Exhibit</a></li>
                <li><a href="#reviews" className="hover:text-gold transition-colors">Testimonials</a></li>
              </ul>
            </div>

            {/* Timings */}
            <div>
              <h4 className="font-serif text-white text-xs font-bold uppercase tracking-widest mb-4">
                CULINARY HOURS
              </h4>
              <ul className="flex flex-col gap-2 text-xs text-neutral-400 font-mono">
                <li>Monday - Sunday</li>
                <li className="text-gold font-bold">12:00 PM - 12:00 AM</li>
                <li className="text-[10px] text-neutral-500 mt-2">Kitchen active till 11:45 PM</li>
              </ul>
            </div>

            {/* Contact Hotline details */}
            <div className="flex flex-col gap-3">
              <h4 className="font-serif text-white text-xs font-bold uppercase tracking-widest mb-4">
                RESERVATIONS
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Contact our concierge directly via mobile or WhatsApp for group dining or private events:
              </p>
              <a
                href="tel:+923338181815"
                className="text-gold font-mono font-bold hover:underline"
              >
                +92 333 8181815
              </a>
              {/* Social anchors */}
              <div className="flex items-center gap-3.5 mt-2">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-gold transition-colors" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-gold transition-colors" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Lower Bottom Footer Credit Line */}
          <div className="mt-16 pt-8 border-t border-gold/15 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 text-center md:text-left">
            <div className="flex flex-col gap-1">
              <p className="text-[11px] text-neutral-500 tracking-wide">
                &copy; 2026 Picking Chinese Food. All culinary recipes are strictly registered.
              </p>
              <p className="text-[10px] text-neutral-600 font-mono">
                Created by Fast Target Co GT
              </p>
            </div>

            {/* Closing elegant message, as requested */}
            <div className="flex flex-col items-center md:items-end">
              <span className="text-gold font-serif italic text-sm tracking-wide">
                "Thank you for choosing Picking Chinese Food. Every bite tells a story."
              </span>
              <span className="text-[10px] text-neutral-500 font-serif mt-1">
                🍜 Don't miss today's special: Chowmin 🍜
              </span>
            </div>
          </div>

        </div>
      </footer>

      {/* --- CONCIERGE FLOATERS & ACTIONS --- */}
      <BuyNowNotification />
      <ChefDragonChat />
      <WhatsAppFloat />

    </div>
  );
}
