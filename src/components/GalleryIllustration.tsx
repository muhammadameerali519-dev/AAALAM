import { motion } from 'motion/react';

interface GalleryIllustrationProps {
  type: 'noodles' | 'manchurian' | 'soup' | 'spring_roll' | 'rice' | 'prawns' | 'seafood' | 'platter';
}

export default function GalleryIllustration({ type }: GalleryIllustrationProps) {
  // Common container elements
  const renderArt = () => {
    switch (type) {
      case 'noodles':
        return (
          <g>
            {/* Plate base */}
            <ellipse cx="200" cy="220" rx="130" ry="40" fill="#0c0a06" stroke="#D4AF37" strokeWidth="2" />
            <ellipse cx="200" cy="220" rx="100" ry="30" fill="#000" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.4" />
            
            {/* Floating Noodles */}
            <path d="M 110,215 Q 160,180 200,210 T 290,210" stroke="#FFD700" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M 120,225 Q 170,195 210,220 T 280,225" stroke="#D4AF37" strokeWidth="5" strokeLinecap="round" fill="none" />
            <path d="M 130,210 Q 180,170 220,205 T 270,215" stroke="#F3E5AB" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 140,230 Q 190,190 230,225 T 260,230" stroke="#FFD700" strokeWidth="3" strokeLinecap="round" fill="none" />
            
            {/* Chopsticks standing off plate */}
            <line x1="160" y1="130" x2="270" y2="250" stroke="#1c1c1c" strokeWidth="7" strokeLinecap="round" />
            <line x1="160" y1="130" x2="270" y2="250" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3,10" />
            <line x1="150" y1="140" x2="250" y2="260" stroke="#111" strokeWidth="7" strokeLinecap="round" />
            
            {/* Garnish dots */}
            <circle cx="160" cy="210" r="3" fill="#4CBB17" />
            <circle cx="240" cy="220" r="4" fill="#4CBB17" />
            <circle cx="210" cy="205" r="3" fill="#4CBB17" />
            
            {/* Shrimp on top */}
            <path d="M 180,195 C 172,190 165,198 175,205 C 180,210 188,202 188,198 Z" fill="#E97451" stroke="#D4AF37" strokeWidth="1" />
          </g>
        );
      case 'manchurian':
        return (
          <g>
            {/* Elegant bowl */}
            <path d="M 90,200 C 90,290 310,290 310,200 Z" fill="#0d0d0d" stroke="#D4AF37" strokeWidth="4" />
            <ellipse cx="200" cy="200" rx="110" ry="20" fill="#15120a" stroke="#D4AF37" strokeWidth="2" />
            
            {/* Gravy Sauce Surface */}
            <ellipse cx="200" cy="200" rx="100" ry="15" fill="#58111A" />
            
            {/* Floating Manchurian Chicken Cubes (glowing red-brown cubes) */}
            <rect x="140" y="185" width="22" height="18" rx="4" fill="#800020" stroke="#D4AF37" strokeWidth="1.5" />
            <rect x="180" y="190" width="25" height="20" rx="4" fill="#8B0000" stroke="#D4AF37" strokeWidth="1.5" />
            <rect x="220" y="182" width="20" height="18" rx="4" fill="#722F37" stroke="#D4AF37" strokeWidth="1.5" />
            <rect x="160" y="195" width="24" height="18" rx="4" fill="#913831" stroke="#D4AF37" strokeWidth="1.5" />
            <rect x="205" y="198" width="22" height="16" rx="4" fill="#800020" stroke="#D4AF37" strokeWidth="1.5" />

            {/* Sauce Glaze / Shine lines */}
            <path d="M 120,198 Q 200,210 280,198" stroke="#E32636" strokeWidth="2" fill="none" strokeOpacity="0.6" />
            
            {/* Scallion rings sprinkle */}
            <circle cx="150" cy="192" r="2.5" fill="#4CBB17" />
            <circle cx="190" cy="198" r="2.5" fill="#4CBB17" />
            <circle cx="230" cy="190" r="2.5" fill="#4CBB17" />
            <circle cx="215" cy="204" r="2" fill="#4CBB17" />
            <circle cx="170" cy="201" r="2.5" fill="#4CBB17" />
          </g>
        );
      case 'soup':
        return (
          <g>
            {/* Steaming Soup bowl */}
            <path d="M 100,200 C 100,280 300,280 300,200 Z" fill="#080808" stroke="#D4AF37" strokeWidth="4" />
            <ellipse cx="200" cy="200" rx="100" ry="20" fill="#120e06" stroke="#D4AF37" strokeWidth="2" />
            
            {/* Liquid Surface */}
            <ellipse cx="200" cy="200" rx="92" ry="15" fill="#966A38" fillOpacity="0.8" />
            
            {/* Slices / toppings */}
            <circle cx="170" cy="198" r="10" fill="#fff" stroke="#D4AF37" strokeWidth="1" />
            <circle cx="170" cy="198" r="5" fill="#FFD700" />
            
            <path d="M 220,195 C 215,190 205,195 210,202 Z" fill="#E97451" />
            <rect x="190" y="196" width="12" height="6" rx="2" fill="#2E1A16" /> {/* Black mushroom */}
            
            {/* Elegant Spoon leaning */}
            <path d="M 130,170 Q 150,190 175,200 L 170,205 Q 145,195 125,175 Z" fill="#D4AF37" />
            
            {/* Steam wisps rising */}
            <path d="M 160,160 Q 150,140 170,120 T 160,90" stroke="#F3E5AB" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" fill="none" />
            <path d="M 200,150 Q 210,130 190,110 T 210,80" stroke="#F3E5AB" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" fill="none" />
            <path d="M 240,160 Q 230,140 250,120 T 240,95" stroke="#F3E5AB" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.3" fill="none" />
          </g>
        );
      case 'spring_roll':
        return (
          <g>
            {/* Rectangular Plate */}
            <polygon points="90,225 310,225 290,265 110,265" fill="#0a0a0a" stroke="#D4AF37" strokeWidth="2" />
            
            {/* Three Stacked Crispy Rolls */}
            {/* Roll 1 (Bottom Left) */}
            <g transform="rotate(-15 150 220)">
              <rect x="110" y="210" width="80" height="24" rx="6" fill="#C58F3B" stroke="#D4AF37" strokeWidth="2" />
              <line x1="120" y1="215" x2="135" y2="230" stroke="#9A691F" strokeWidth="2" />
              <line x1="140" y1="215" x2="155" y2="230" stroke="#9A691F" strokeWidth="2" />
              <line x1="160" y1="215" x2="175" y2="230" stroke="#9A691F" strokeWidth="2" />
            </g>
            
            {/* Roll 2 (Bottom Right) */}
            <g transform="rotate(10 230 220)">
              <rect x="190" y="200" width="80" height="24" rx="6" fill="#C58F3B" stroke="#D4AF37" strokeWidth="2" />
              <line x1="200" y1="205" x2="215" y2="220" stroke="#9A691F" strokeWidth="2" />
              <line x1="220" y1="205" x2="235" y2="220" stroke="#9A691F" strokeWidth="2" />
              <line x1="240" y1="205" x2="255" y2="220" stroke="#9A691F" strokeWidth="2" />
            </g>

            {/* Roll 3 (Top Stacked Middle) */}
            <g transform="rotate(-3 190 190)">
              <rect x="150" y="180" width="85" height="26" rx="6" fill="#D4AF37" stroke="#FFF" strokeWidth="1" />
              <line x1="165" y1="185" x2="180" y2="202" stroke="#9A691F" strokeWidth="2.5" />
              <line x1="185" y1="185" x2="200" y2="202" stroke="#9A691F" strokeWidth="2.5" />
              <line x1="205" y1="185" x2="220" y2="202" stroke="#9A691F" strokeWidth="2.5" />
            </g>

            {/* Sauce Bowl (Mini) */}
            <circle cx="200" cy="245" r="18" fill="#111" stroke="#D4AF37" strokeWidth="1.5" />
            <circle cx="200" cy="245" r="14" fill="#58111A" /> {/* Red chili sauce */}
          </g>
        );
      case 'rice':
        return (
          <g>
            {/* Large porcelain-styled bowl of Fried Rice */}
            <path d="M 110,210 C 110,285 290,285 290,210 Z" fill="#080808" stroke="#D4AF37" strokeWidth="4" />
            <ellipse cx="200" cy="210" rx="90" ry="18" fill="#151515" stroke="#D4AF37" strokeWidth="1" />
            
            {/* Mound of Rice rising above rim */}
            <path d="M 112,205 C 130,165 270,165 288,205 Z" fill="#F5E6C8" stroke="#D4AF37" strokeWidth="1.5" />
            
            {/* Scattered Grains effect on rice mound */}
            <ellipse cx="160" cy="190" rx="3" ry="1.5" fill="#FFF" />
            <ellipse cx="180" cy="180" rx="3" ry="1.5" fill="#D4AF37" />
            <ellipse cx="210" cy="185" rx="3" ry="1.5" fill="#FFF" />
            <ellipse cx="230" cy="195" rx="3" ry="1.5" fill="#D4AF37" />
            <ellipse cx="195" cy="195" rx="3" ry="1.5" fill="#FFF" />

            {/* Tiny Vegetable Cubes on Rice (Carrot orange, pea green) */}
            <rect x="150" y="195" width="4" height="4" fill="#FF7F50" />
            <rect x="235" y="190" width="4" height="4" fill="#FF7F50" />
            <rect x="180" y="190" width="4" height="4" fill="#4CBB17" rx="1" />
            <rect x="215" y="180" width="4" height="4" fill="#4CBB17" rx="1" />
            <rect x="195" y="185" width="4" height="4" fill="#FFD700" /> {/* Egg pieces */}
            <rect x="170" y="180" width="4" height="4" fill="#FFD700" />
          </g>
        );
      case 'prawns':
        return (
          <g>
            {/* Platter */}
            <ellipse cx="200" cy="220" rx="125" ry="35" fill="#0d0d0d" stroke="#D4AF37" strokeWidth="2.5" />
            
            {/* Artfully arranged Dhaka Tail Prawns (Butterfly Shape) */}
            <g transform="translate(0, 5)">
              {/* Prawn 1 (Left) */}
              <g transform="translate(130, 210) rotate(-20)">
                <path d="M 0,0 C -15,-10 -25,10 0,20 C 15,10 5,-10 0,0" fill="#E97451" stroke="#D4AF37" strokeWidth="1.5" />
                <path d="M -15,-10 Q -30,-15 -25,-5" stroke="#D4AF37" strokeWidth="2" fill="none" /> {/* Tail fin */}
                <circle cx="-5" cy="8" r="1.5" fill="#FFD700" /> {/* Sesame grains */}
                <circle cx="3" cy="12" r="1.5" fill="#FFF" />
              </g>

              {/* Prawn 2 (Center) */}
              <g transform="translate(200, 205) rotate(0)">
                <path d="M 0,0 C -15,-10 -25,10 0,20 C 15,10 5,-10 0,0" fill="#E55B3C" stroke="#D4AF37" strokeWidth="1.5" />
                <path d="M -15,-10 Q -30,-15 -25,-5" stroke="#D4AF37" strokeWidth="2" fill="none" />
                <circle cx="-5" cy="8" r="1.5" fill="#FFD700" />
                <circle cx="4" cy="4" r="1.5" fill="#FFF" />
              </g>

              {/* Prawn 3 (Right) */}
              <g transform="translate(270, 210) rotate(20)">
                <path d="M 0,0 C -15,-10 -25,10 0,20 C 15,10 5,-10 0,0" fill="#E97451" stroke="#D4AF37" strokeWidth="1.5" />
                <path d="M -15,-10 Q -30,-15 -25,-5" stroke="#D4AF37" strokeWidth="2" fill="none" />
                <circle cx="-2" cy="6" r="1.5" fill="#FFD700" />
                <circle cx="2" cy="10" r="1.5" fill="#FFF" />
              </g>
            </g>

            {/* Sliced lemon on side */}
            <circle cx="110" cy="225" r="12" fill="#FFD700" stroke="#FFF" strokeWidth="1" />
            <line x1="110" y1="213" x2="110" y2="237" stroke="#FFF" strokeWidth="0.5" />
            <line x1="98" y1="225" x2="122" y2="225" stroke="#FFF" strokeWidth="0.5" />
          </g>
        );
      case 'seafood':
        return (
          <g>
            {/* Elegant deep sea circular dish plate */}
            <circle cx="200" cy="210" r="110" fill="#070707" stroke="#D4AF37" strokeWidth="3" />
            <circle cx="200" cy="210" r="100" fill="#000" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.4" />
            
            {/* Red snapper / fish motif styled with gold fillets */}
            <g transform="translate(140, 180)">
              {/* Fish body */}
              <path d="M 10,30 C 40,0 90,0 110,30 C 90,60 40,60 10,30" fill="#262626" stroke="#D4AF37" strokeWidth="2" />
              {/* Gold scales details */}
              <path d="M 40,20 Q 50,30 40,40 M 60,15 Q 70,30 60,45 M 80,20 Q 90,30 80,40" stroke="#D4AF37" strokeWidth="1.5" fill="none" />
              {/* Fish tail */}
              <path d="M 10,30 L -15,15 L -10,30 L -15,45 Z" fill="#D4AF37" />
              {/* Fish eye */}
              <circle cx="95" cy="26" r="3" fill="#FFD700" />
              <circle cx="95" cy="26" r="1" fill="#000" />
            </g>

            {/* Fresh cilantro leaves vector sprinkled */}
            <path d="M 130,230 Q 120,240 135,245 Z" fill="#4CBB17" />
            <path d="M 270,180 Q 280,190 265,195 Z" fill="#4CBB17" />
          </g>
        );
      case 'platter':
        return (
          <g>
            {/* Royal Feast Platter (Gigantic luxury divided platter) */}
            <ellipse cx="200" cy="220" rx="140" ry="45" fill="#0a0a0a" stroke="#D4AF37" strokeWidth="4" />
            
            {/* Division lines (Gold) */}
            <line x1="200" y1="175" x2="200" y2="265" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.5" />
            <line x1="80" y1="220" x2="320" y2="220" stroke="#D4AF37" strokeWidth="1.5" strokeOpacity="0.5" />
            
            {/* Mini food summaries in divisions */}
            {/* Rice in Division 1 (Top Left) */}
            <ellipse cx="150" cy="200" rx="20" ry="8" fill="#F5E6C8" />
            <circle cx="145" cy="198" r="2.5" fill="#FF7F50" />
            <circle cx="155" cy="202" r="2.5" fill="#4CBB17" />

            {/* Noodles in Division 2 (Top Right) */}
            <path d="M 230,200 Q 250,190 260,202" stroke="#FFD700" strokeWidth="3" fill="none" />
            <path d="M 235,203 Q 255,193 255,205" stroke="#D4AF37" strokeWidth="2.5" fill="none" />

            {/* Manchurian in Division 3 (Bottom Left) */}
            <circle cx="145" cy="235" r="5" fill="#8B0000" />
            <circle cx="155" cy="238" r="6" fill="#800020" />
            <circle cx="160" cy="232" r="4" fill="#913831" />

            {/* Spring Roll in Division 4 (Bottom Right) */}
            <rect x="230" y="228" width="25" height="10" rx="2" fill="#C58F3B" transform="rotate(10 230 228)" />
            <rect x="245" y="235" width="25" height="10" rx="2" fill="#D4AF37" transform="rotate(-5 245 235)" />
            
            {/* Center imperial gold crown/seal */}
            <circle cx="200" cy="220" r="15" fill="#000" stroke="#FFD700" strokeWidth="2" />
            <path d="M 195,223 L 193,217 L 197,219 L 200,214 L 203,219 L 207,217 L 205,223 Z" fill="#FFD700" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Dynamic Animated Background Aura */}
      <div className="absolute w-[80%] h-[80%] rounded-full bg-radial from-gold/10 via-transparent to-transparent blur-2xl opacity-70" />
      
      <svg
        className="w-[85%] h-[85%] max-w-[280px] max-h-[280px]"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative Compass Frame */}
        <circle cx="200" cy="200" r="180" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.15" />
        <circle cx="200" cy="200" r="172" stroke="#D4AF37" strokeWidth="0.5" strokeOpacity="0.1" strokeDasharray="4,8" />
        
        {/* Render selected vector art */}
        {renderArt()}
      </svg>
    </div>
  );
}
