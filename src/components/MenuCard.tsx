import React, { useState, useRef, MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ShoppingBag, Star, Sparkles, Award } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuCardProps {
  item: MenuItem;
  key?: string | number;
}

export default function MenuCard({ item }: MenuCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for 3D tilt physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth out tilt transitions
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 100, damping: 15 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 100, damping: 15 });

  // Light flare reflection position
  const shineX = useTransform(x, [-0.5, 0.5], ['0%', '100%']);
  const shineY = useTransform(y, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relativeX = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const relativeY = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    x.set(relativeX);
    y.set(relativeY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  // WhatsApp Order Link Builder
  const getWhatsAppLink = (name: string, isPrawnPrice: boolean = false, isHalfPrice: boolean = false) => {
    let orderDetail = name;
    if (isPrawnPrice) orderDetail += " (Prawn)";
    else if (item.category === 'noodles' && item.prices?.chicken) orderDetail += " (Chicken)";
    
    if (isHalfPrice) orderDetail += " (Half)";
    else if (item.prices?.full && item.prices?.half) orderDetail += " (Full)";

    const message = `Hello, I want to order ${orderDetail}.`;
    return `https://wa.me/923338181815?text=${encodeURIComponent(message)}`;
  };

  // Render highly polished dynamic Category SVG Illustrations (rather than raw photos)
  const renderCategoryIcon = () => {
    const strokeColor = isHovered ? '#FFD700' : '#D4AF37';
    switch (item.category) {
      case 'starters':
        return (
          <svg className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none">
            {/* Plate */}
            <ellipse cx="50" cy="65" rx="35" ry="12" stroke={strokeColor} strokeWidth="1.5" strokeOpacity="0.4" />
            {/* Spring Roll representation */}
            <g transform="rotate(-15 45 55)">
              <rect x="25" y="48" width="35" height="11" rx="3" fill="#050505" stroke={strokeColor} strokeWidth="2" />
              <line x1="30" y1="50" x2="33" y2="57" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.5" />
              <line x1="40" y1="50" x2="43" y2="57" stroke={strokeColor} strokeWidth="1" strokeOpacity="0.5" />
            </g>
            <g transform="rotate(10 60 58)">
              <rect x="42" y="52" width="35" height="11" rx="3" fill="#050505" stroke={strokeColor} strokeWidth="2" />
            </g>
          </svg>
        );
      case 'soups':
        return (
          <svg className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none">
            {/* Soup Bowl */}
            <path d="M 25,50 C 25,75 75,75 75,50 Z" fill="#000" stroke={strokeColor} strokeWidth="2.5" />
            <ellipse cx="50" cy="50" rx="25" ry="6" stroke={strokeColor} strokeWidth="1.5" />
            {/* Steam */}
            <path d="M 42,38 Q 38,28 44,22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
            <path d="M 50,34 Q 54,26 48,18" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
            <path d="M 58,38 Q 54,28 60,22" stroke={strokeColor} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4" />
          </svg>
        );
      case 'chicken_gravy':
        return (
          <svg className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none">
            {/* Wok Base */}
            <path d="M 20,48 Q 50,78 80,48" stroke={strokeColor} strokeWidth="2.5" fill="#000" />
            <ellipse cx="50" cy="48" rx="30" ry="8" stroke={strokeColor} strokeWidth="1.5" />
            {/* Chicken chunk vectors */}
            <rect x="38" y="44" width="10" height="8" rx="2" fill="#000" stroke={strokeColor} strokeWidth="1.5" />
            <rect x="52" y="42" width="12" height="9" rx="2" fill="#000" stroke={strokeColor} strokeWidth="1.5" />
            {/* Wok handles */}
            <path d="M 20,48 C 15,45 15,40 20,42" stroke={strokeColor} strokeWidth="2" />
            <path d="M 80,48 C 85,45 85,40 80,42" stroke={strokeColor} strokeWidth="2" />
          </svg>
        );
      case 'prawn_gravy':
        return (
          <svg className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none">
            {/* Platter Rim */}
            <ellipse cx="50" cy="55" rx="35" ry="12" stroke={strokeColor} strokeWidth="2" />
            {/* Prawn curve */}
            <path d="M 40,48 C 45,35 60,40 55,54 C 52,60 42,56 46,50" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="58" y1="41" x2="65" y2="35" stroke={strokeColor} strokeWidth="1" /> {/* Tail fin */}
          </svg>
        );
      case 'noodles':
        return (
          <svg className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none">
            {/* Noodle Bowl */}
            <path d="M 25,55 C 25,75 75,75 75,55 Z" fill="#000" stroke={strokeColor} strokeWidth="2.5" />
            <ellipse cx="50" cy="55" rx="25" ry="5" stroke={strokeColor} strokeWidth="1.5" />
            {/* Chopsticks lifting noodles */}
            <line x1="30" y1="35" x2="70" y2="25" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
            <line x1="28" y1="42" x2="68" y2="30" stroke="#111" strokeWidth="3" strokeLinecap="round" />
            {/* Draped noodles */}
            <path d="M 38,33 Q 32,48 45,55" stroke="#FFD700" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 45,31 Q 40,45 49,55" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'rice':
        return (
          <svg className="w-16 h-16 transition-transform duration-300 group-hover:scale-110" viewBox="0 0 100 100" fill="none">
            {/* Bowl */}
            <path d="M 25,52 C 25,74 75,74 75,52 Z" fill="#000" stroke={strokeColor} strokeWidth="2.5" />
            {/* Mound of Rice */}
            <path d="M 27,51 C 35,38 65,38 73,51 Z" fill="#000" stroke={strokeColor} strokeWidth="1.5" />
            {/* Accent sprinkles */}
            <circle cx="45" cy="46" r="1.5" fill={strokeColor} />
            <circle cx="55" cy="44" r="1.5" fill="#fff" />
            <circle cx="50" cy="48" r="1.5" fill={strokeColor} />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateX,
        rotateY: rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative w-full rounded-2xl glass-panel p-6 overflow-hidden transition-all duration-300 flex flex-col justify-between group h-full ${
        isHovered ? 'border-gold/50 shadow-[0_10px_30px_rgba(212,175,55,0.15)] bg-neutral-950/90' : 'bg-neutral-950/70'
      }`}
    >
      {/* 3D dynamic metallic light reflection (shine overlay) */}
      {isHovered && (
        <motion.div
          style={{
            background: `radial-gradient(circle at ${shineX} ${shineY}, rgba(255,215,0,0.1) 0%, transparent 60%)`,
          }}
          className="absolute inset-0 pointer-events-none z-10"
        />
      )}

      {/* Decorative Golden Corner Tabs */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-gold/30 group-hover:border-gold transition-colors duration-300 rounded-tl-xl" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-gold/30 group-hover:border-gold transition-colors duration-300 rounded-br-xl" />

      {/* Badges container */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1.5 items-end">
        {/* Fan Favorite Badge for featured Chowmin Category, as requested */}
        {item.isFanFavorite && (
          <span className="px-2.5 py-0.5 text-[9px] font-mono tracking-widest bg-gradient-to-r from-red-600 to-amber-500 text-white font-extrabold rounded-full flex items-center gap-1 shadow-md">
            <Star className="w-2.5 h-2.5 fill-white" />
            <span>FAN FAVORITE</span>
          </span>
        )}

        {item.isBestseller && (
          <span className="px-2.5 py-0.5 text-[9px] font-mono tracking-widest bg-gradient-to-r from-gold-dark to-gold text-black font-extrabold rounded-full flex items-center gap-1 shadow-md">
            <Award className="w-2.5 h-2.5 fill-black" />
            <span>BEST SELLER</span>
          </span>
        )}

        {item.isChefRecommended && (
          <span className="px-2.5 py-0.5 text-[9px] font-serif tracking-widest bg-black border border-gold text-gold font-bold rounded-full flex items-center gap-1 shadow-md">
            <Sparkles className="w-2.5 h-2.5" />
            <span>CHEF CHOICE</span>
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="relative z-10 flex flex-col gap-4">
        {/* Vector Illustration Plate Container */}
        <div className="w-full h-24 flex items-center justify-center bg-radial from-gold/5 to-transparent rounded-xl overflow-hidden relative">
          {renderCategoryIcon()}
          {item.quantity && (
            <span className="absolute bottom-1 right-2 px-1.5 py-0.5 bg-black/80 border border-gold/20 rounded text-[9px] font-mono text-gold-light tracking-wider">
              {item.quantity}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <div>
          <h3 className="font-serif text-white font-bold text-base md:text-lg tracking-wide group-hover:text-gold transition-colors duration-300">
            {item.name}
          </h3>
          <p className="text-neutral-400 text-xs mt-1.5 leading-relaxed font-sans line-clamp-3">
            {item.description}
          </p>
        </div>
      </div>

      {/* Price & Action Button Area */}
      <div className="mt-6 pt-4 border-t border-gold/10 flex flex-col gap-3 relative z-10">
        {/* Price display options */}
        {item.prices ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Soups & Rice: Half / Full */}
            {item.prices.half && item.prices.full && (
              <>
                <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-500 font-mono">HALF</span>
                  <span className="text-sm font-mono text-gold-light font-bold">Rs.{item.prices.half}</span>
                </div>
                <div className="w-[1px] h-6 bg-gold/15" />
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-neutral-500 font-mono">FULL</span>
                  <span className="text-sm font-mono text-gold font-bold">Rs.{item.prices.full}</span>
                </div>
              </>
            )}

            {/* Noodles: Chicken / Prawn */}
            {item.prices.chicken && item.prices.prawn && (
              <>
                <div className="flex flex-col">
                  <span className="text-[10px] text-neutral-500 font-mono">CHICKEN</span>
                  <span className="text-sm font-mono text-gold-light font-bold">Rs.{item.prices.chicken}</span>
                </div>
                <div className="w-[1px] h-6 bg-gold/15" />
                <div className="flex flex-col items-end">
                  <span className="text-[10px] text-neutral-500 font-mono">PRAWN</span>
                  <span className="text-sm font-mono text-gold font-bold">Rs.{item.prices.prawn}</span>
                </div>
              </>
            )}
          </div>
        ) : (
          /* Single Flat Price */
          <div className="flex flex-col">
            <span className="text-[10px] text-neutral-500 font-mono">GOLD SELECTION</span>
            <span className="text-lg font-mono text-gold font-extrabold">Rs.{item.price}</span>
          </div>
        )}

        {/* Action Button: Direct WhatsApp Link with pre-filled message */}
        {item.prices ? (
          <div className="grid grid-cols-2 gap-2">
            {/* Dual Ordering Option for split pricing */}
            {item.prices.half && item.prices.full && (
              <>
                <a
                  href={getWhatsAppLink(item.name, false, true)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-neutral-900 border border-gold/20 hover:border-gold/60 text-gold-light hover:text-white font-serif text-[10px] tracking-wider font-extrabold transition-all"
                >
                  <span>ORDER HALF</span>
                </a>
                <a
                  href={getWhatsAppLink(item.name, false, false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-serif text-[10px] tracking-wider font-extrabold transition-all hover:brightness-115"
                >
                  <span>ORDER FULL</span>
                </a>
              </>
            )}

            {item.prices.chicken && item.prices.prawn && (
              <>
                <a
                  href={getWhatsAppLink(item.name, false, false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-neutral-900 border border-gold/20 hover:border-gold/60 text-gold-light hover:text-white font-serif text-[10px] tracking-wider font-extrabold transition-all"
                >
                  <span>CHICKEN</span>
                </a>
                <a
                  href={getWhatsAppLink(item.name, true, false)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2 px-1 rounded-xl bg-gradient-to-r from-gold-dark to-gold text-black font-serif text-[10px] tracking-wider font-extrabold transition-all hover:brightness-115"
                >
                  <span>PRAWN</span>
                </a>
              </>
            )}
          </div>
        ) : (
          /* Single Order Button */
          <a
            href={getWhatsAppLink(item.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-gold-dark via-gold to-gold-light text-black font-serif text-xs font-black tracking-widest shadow-md transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] active:scale-98"
          >
            <span>ORDER NOW</span>
            <ShoppingBag className="w-3.5 h-3.5 fill-black" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
