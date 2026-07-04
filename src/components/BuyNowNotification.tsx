import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Flame, ArrowRight, ShoppingCart } from 'lucide-react';

export default function BuyNowNotification() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show the "BUY NOW" banner 6 seconds after loading, as requested
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-6 left-6 z-40 max-w-[90vw] w-[340px] pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, x: -100, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -100, scale: 0.9 }}
          transition={{ type: 'spring', damping: 20, stiffness: 150 }}
          className="relative bg-black border-2 border-gold rounded-2xl p-5 shadow-[0_20px_50px_rgba(212,175,55,0.4)] overflow-hidden gold-glow"
        >
          {/* Glowing Background Radial */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-radial from-yellow-rich/20 via-transparent to-transparent blur-xl pointer-events-none -z-10" />

          {/* Close button */}
          <button
            onClick={() => setIsVisible(false)}
            className="absolute top-3.5 right-3.5 p-1 rounded-full hover:bg-gold/10 text-gold-light/60 hover:text-gold transition-colors duration-200 cursor-pointer"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Golden Corner Trim */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold rounded-tl-2xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold rounded-br-2xl pointer-events-none" />

          {/* Tag */}
          <div className="flex items-center gap-1.5 text-yellow-rich font-mono text-[10px] tracking-widest uppercase mb-2 animate-pulse">
            <Flame className="w-3.5 h-3.5 text-yellow-rich fill-yellow-rich" />
            <span>EXCLUSIVE TODAY OFFER</span>
          </div>

          <h4 className="font-serif text-white font-black text-lg tracking-wide leading-tight mb-1">
            TRY THE SPECIAL CHOWMIN
          </h4>
          <p className="text-xs text-gold-light/80 mb-4 leading-relaxed">
            Wok-tossed hand-pulled noodles with chicken, fresh prawns, and secret imperial seasonings. 
          </p>

          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="block text-[10px] text-neutral-500 font-mono">EXCLUSIVE PRICE</span>
              <div className="flex items-baseline gap-1">
                <span className="text-yellow-rich font-mono font-bold text-lg">Rs.1200</span>
                <span className="text-neutral-500 line-through text-[10px] font-mono">Rs.1500</span>
              </div>
            </div>

            <motion.a
              href="https://wa.me/923338181815?text=Hello,%20I%20want%20to%20order%20Special%20Chowmin"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-gold to-yellow-rich text-black font-serif font-black text-xs tracking-wider shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>BUY NOW</span>
              <ShoppingCart className="w-3.5 h-3.5 fill-black" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
