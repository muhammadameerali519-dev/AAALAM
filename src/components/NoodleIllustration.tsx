import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

export default function NoodleIllustration() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for high-end feeling physics
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  // Transforms for layers
  const rotateX = useTransform(springY, [-0.5, 0.5], [15, -15]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-15, 15]);
  const translateX1 = useTransform(springX, [-0.5, 0.5], [-20, 20]);
  const translateY1 = useTransform(springY, [-0.5, 0.5], [-20, 20]);
  const translateX2 = useTransform(springX, [-0.5, 0.5], [15, -15]);
  const translateY2 = useTransform(springY, [-0.5, 0.5], [15, -15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
      mouseX.set(x);
      mouseY.set(y);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    const container = containerRef.current;
    if (container) {
      window.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (container) {
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [mouseX, mouseY]);

  return (
    <div
      ref={containerRef}
      id="hero-canvas-container"
      className="relative w-full h-[320px] md:h-[500px] flex items-center justify-center cursor-pointer select-none overflow-visible"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Cinematic Radial Gold Glow */}
      <div className="absolute w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-radial from-gold/15 via-gold/5 to-transparent blur-3xl -z-10 animate-pulse duration-5000" />

      {/* Floating Golden Particles Layer (Parallax 1) */}
      <motion.div
        style={{ x: translateX2, y: translateY2 }}
        className="absolute inset-0 pointer-events-none -z-5"
      >
        {/* Floating Stars / Dots */}
        <div className="absolute top-10 left-12 w-3 h-3 bg-gold/40 rounded-full blur-[1px] animate-bounce duration-[3s]" />
        <div className="absolute bottom-16 right-16 w-2 h-2 bg-gold-light/60 rounded-full blur-[1px] animate-ping duration-[4s]" />
        <div className="absolute top-1/4 right-1/4 w-4 h-4 border border-gold/30 rounded-full animate-spin duration-[8s]" />
        <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-yellow-rich/50 rounded-full blur-[1.5px] animate-pulse duration-[2s]" />
      </motion.div>

      {/* Main Interactive 3D Card (Parallax 2) */}
      <motion.div
        style={{
          rotateX: rotateX,
          rotateY: rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-[280px] h-[280px] md:w-[420px] md:h-[420px] flex items-center justify-center"
      >
        {/* Decorative Ring Background */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 40, ease: 'linear' }}
          className="absolute inset-4 md:inset-8 border border-dashed border-gold/15 rounded-full pointer-events-none"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 60, ease: 'linear' }}
          className="absolute inset-0 border border-gold/5 rounded-full pointer-events-none flex items-center justify-center"
        >
          {/* Authentic Asian Accent Characters inside Ring */}
          <span className="absolute top-2 text-[10px] font-serif tracking-widest text-gold/25">picking</span>
          <span className="absolute bottom-2 text-[10px] font-serif tracking-widest text-gold/25">authentic</span>
          <span className="absolute left-2 -rotate-90 text-[10px] font-serif tracking-widest text-gold/25">cuisine</span>
          <span className="absolute right-2 rotate-90 text-[10px] font-serif tracking-widest text-gold/25">asian</span>
        </motion.div>

        {/* --- STEAM EFFECTS (CSS animated SVGs) --- */}
        <div className="absolute top-[-30px] md:top-[-60px] h-[80px] md:h-[120px] flex gap-4 pointer-events-none z-20">
          {[1, 2, 3].map((i) => (
            <motion.svg
              key={i}
              className="w-8 md:w-12 h-full text-gold-light/20 fill-none"
              viewBox="0 0 100 200"
              initial={{ y: 20, opacity: 0 }}
              animate={{
                y: [-10, -50],
                x: [0, (i - 2) * 15, 0],
                opacity: [0, 0.4, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 3 + i,
                delay: i * 0.7,
                ease: 'easeInOut',
              }}
            >
              <path
                d="M50,150 Q40,110 60,80 T40,20"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </motion.svg>
          ))}
        </div>

        {/* --- MAIN NOODLE BOWL VECTOR --- */}
        <motion.div
          style={{ x: translateX1, y: translateY1, transformStyle: 'preserve-3d' }}
          animate={{
            y: isHovered ? [0, -10, 0] : [0, -6, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 4,
            ease: 'easeInOut',
          }}
          className="relative w-[220px] h-[220px] md:w-[320px] md:h-[320px] drop-shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
        >
          {/* Background Shadow Circle */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[85%] h-6 bg-black/60 rounded-full blur-md -z-10" />

          {/* Golden glow backplate */}
          <div className="absolute inset-4 rounded-full bg-radial from-gold/20 to-transparent blur-xl -z-5" />

          {/* SVG Illustration */}
          <svg
            className="w-full h-full"
            viewBox="0 0 400 400"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Ring Decor */}
            <circle cx="200" cy="200" r="160" stroke="#D4AF37" strokeWidth="2" strokeOpacity="0.3" />
            <circle cx="200" cy="200" r="150" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.1" />

            {/* Rising Noodles (Behind chopsticks) */}
            <g opacity="0.9">
              {/* Animated noodle loops */}
              <motion.path
                d="M 160,180 Q 180,110 190,140 T 210,180"
                stroke="#FFD700"
                strokeWidth="5"
                strokeLinecap="round"
                animate={{
                  d: [
                    "M 160,180 Q 180,110 190,140 T 210,180",
                    "M 160,180 Q 170,100 195,145 T 210,180",
                    "M 160,180 Q 180,110 190,140 T 210,180"
                  ]
                }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              />
              <motion.path
                d="M 180,180 Q 200,90 220,130 T 240,180"
                stroke="#D4AF37"
                strokeWidth="4"
                strokeLinecap="round"
                animate={{
                  d: [
                    "M 180,180 Q 200,90 220,130 T 240,180",
                    "M 180,180 Q 210,95 210,125 T 240,180",
                    "M 180,180 Q 200,90 220,130 T 240,180"
                  ]
                }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
              />
            </g>

            {/* Chopsticks (Lifting Noodles) */}
            <motion.g
              animate={{
                x: isHovered ? [-2, 2, -2] : [0, 0, 0],
                y: isHovered ? [-5, 3, -5] : [-2, 2, -2],
                rotate: isHovered ? [-1, 1, -1] : [0, 0, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2.5,
                ease: "easeInOut",
              }}
            >
              {/* Back Chopstick */}
              <line x1="120" y1="130" x2="300" y2="70" stroke="#1f1f1f" strokeWidth="8" strokeLinecap="round" />
              <line x1="120" y1="130" x2="300" y2="70" stroke="#D4AF37" strokeWidth="2" strokeDasharray="5,10" strokeLinecap="round" />
              
              {/* Front Chopstick */}
              <line x1="110" y1="145" x2="290" y2="80" stroke="#111" strokeWidth="9" strokeLinecap="round" />
              {/* Gold Accent Tip on Chopsticks */}
              <circle cx="290" cy="80" r="4" fill="#D4AF37" />
              <circle cx="300" cy="70" r="3" fill="#D4AF37" />

              {/* Noodle draped over chopsticks */}
              <path d="M 140,135 Q 120,165 145,200" stroke="#FFD700" strokeWidth="5" strokeLinecap="round" fill="none" />
              <path d="M 150,130 Q 135,175 160,205" stroke="#D4AF37" strokeWidth="4" strokeLinecap="round" fill="none" />
            </motion.g>

            {/* Bowl Body (Luxury Black & Gold Lacquer) */}
            {/* Inner Dark Soup surface */}
            <ellipse cx="200" cy="220" rx="110" ry="25" fill="#0c0a05" stroke="#D4AF37" strokeWidth="1" />
            
            {/* Ingredients inside Bowl (Prawns, scallions, eggs, carrots vectors) */}
            {/* Prawn Illustration */}
            <motion.path 
              d="M 150,215 C 140,205 130,215 140,225 C 145,230 155,225 155,220 Z" 
              fill="#E97451" 
              stroke="#D4AF37" 
              strokeWidth="1.5"
              animate={{ rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            />
            {/* Egg Slice */}
            <circle cx="230" cy="215" r="14" fill="#fff" stroke="#D4AF37" strokeWidth="1" />
            <circle cx="230" cy="215" r="8" fill="#FFD700" />
            
            {/* Green Scallion Bits */}
            <rect x="170" y="218" width="6" height="4" rx="1" fill="#4CBB17" transform="rotate(15 170 218)" />
            <rect x="210" y="222" width="7" height="4" rx="1" fill="#4CBB17" transform="rotate(-30 210 222)" />
            <rect x="185" y="224" width="5" height="3" rx="1" fill="#4CBB17" transform="rotate(45 185 224)" />

            {/* Main Bowl Shading and Gold Pattern */}
            <path d="M 90,220 C 90,300 310,300 310,220 Z" fill="#080808" stroke="#D4AF37" strokeWidth="6" />
            
            {/* Elegant Luxury Chinese Dragon/Flame Pattern on Bowl */}
            <path d="M 115,235 C 130,265 170,270 200,270 C 230,270 270,265 285,235 C 270,255 230,260 200,260 C 170,260 130,255 115,235 Z" fill="#D4AF37" fillOpacity="0.7" />
            
            {/* Gold Rim Band */}
            <path d="M 90,220 Q 200,230 310,220" stroke="#FFD700" strokeWidth="3" fill="none" />
            
            {/* Bowl Stand/Foot */}
            <path d="M 160,285 Q 200,290 240,285 L 230,300 Q 200,302 170,300 Z" fill="#151515" stroke="#D4AF37" strokeWidth="2" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Rotating Ring Accent (Outside) */}
      <div className="absolute right-4 bottom-10 md:right-20 md:bottom-20 w-16 h-16 md:w-24 md:h-24 pointer-events-none opacity-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 15, ease: 'linear' }}
          className="w-full h-full border border-gold/35 rounded-full flex items-center justify-center border-dashed"
        >
          <span className="text-[8px] md:text-[10px] font-serif text-gold font-bold">100% AUTHENTIC</span>
        </motion.div>
      </div>
    </div>
  );
}
