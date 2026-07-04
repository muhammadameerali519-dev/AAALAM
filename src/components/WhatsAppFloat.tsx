import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  const whatsAppNumber = "+923338181815";
  const defaultText = "Hello! I would like to make an inquiry and place an order.";
  const link = `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(defaultText)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 pointer-events-auto">
      <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact Picking Chinese Food on WhatsApp"
        className="relative flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-emerald-600 via-emerald-500 to-green-400 rounded-full text-white shadow-[0_10px_30px_rgba(16,185,129,0.5)] cursor-pointer group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Animated Glow Rings */}
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25" />
        <span className="absolute inset-[-4px] rounded-full border border-emerald-500/30 group-hover:border-emerald-500/50 transition-colors duration-300 pointer-events-none" />

        {/* Floating pulse helper */}
        <MessageCircle className="w-7 h-7 fill-white text-emerald-600 group-hover:rotate-6 transition-transform duration-300" />

        {/* Hover Label */}
        <div className="absolute right-16 px-3 py-1.5 rounded-lg bg-black/90 border border-emerald-500/30 text-[10px] text-green-400 font-mono tracking-wider opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300 shadow-2xl pointer-events-none whitespace-nowrap">
          ORDER VIA WHATSAPP
        </div>
      </motion.a>
    </div>
  );
}
