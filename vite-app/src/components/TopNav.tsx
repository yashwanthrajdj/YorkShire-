import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface TopNavProps {
  title: string;
  showBack?: boolean;
  showShop?: boolean;
  showNotification?: boolean;
}

export default function TopNav({ title, showBack = false, showShop = true, showNotification = true }: TopNavProps) {
  const navigate = useNavigate();
  const [showTopNav, setShowTopNav] = useState(true);
  const lastScrollY = useRef(0);

  const handleScroll = useCallback(() => {
    const currentY = window.scrollY;
    if (currentY > lastScrollY.current && currentY > 80) {
      setShowTopNav(false);
    } else {
      setShowTopNav(true);
    }
    lastScrollY.current = currentY;
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: showTopNav ? 0 : -120, opacity: showTopNav ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 280, damping: 26 }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-4 px-4 md:px-8"
    >
      <div className="flex justify-between items-center w-full max-w-7xl mx-auto gap-4">
        
        {/* ── Left Side: Brand/Title Pill ── */}
        <div className="flex items-center">
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            className="pointer-events-auto flex items-center gap-2 md:gap-3 px-4 py-2.5 md:px-6 md:py-3
              bg-white/80 dark:bg-stone-900/80 backdrop-blur-2xl 
              rounded-full shadow-[0_8px_32px_rgba(61,43,31,0.12)] 
              border border-white/40
              cursor-pointer transition-shadow hover:shadow-[0_12px_40px_rgba(61,43,31,0.18)]"
          >
            {showBack ? (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => navigate(-1)}
                className="w-8 h-8 flex items-center justify-center text-primary -ml-1"
              >
                <span className="material-symbols-outlined text-xl font-bold">arrow_back</span>
              </motion.button>
            ) : (
              <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-caramel-crust flex items-center justify-center p-1.5 shadow-sm -ml-1">
                <span className="material-symbols-outlined text-white text-lg md:text-xl">bakery_dining</span>
              </div>
            )}
            <h1 className="font-headline font-black text-base md:text-lg lg:text-xl text-primary tracking-tight">
              {title}
            </h1>
          </motion.div>
        </div>

        {/* ── Right Side: Dynamic Navbar (Splitted for Icons) ── */}
        <div className="flex items-center gap-3">
          {showNotification && (
            <motion.button
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto relative w-11 h-11 md:w-12 md:h-12 flex items-center justify-center
                bg-white/80 dark:bg-stone-900/80 backdrop-blur-2xl
                rounded-full border border-white/40 shadow-[0_8px_32px_rgba(61,43,31,0.12)]
                text-primary transition-all"
            >
              <span className="material-symbols-outlined text-xl md:text-2xl">notifications</span>
              <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white/60 animate-pulse" />
            </motion.button>
          )}

          {showShop && (
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/cart')}
              className="pointer-events-auto flex items-center gap-2 md:gap-3 px-5 py-2.5 md:px-7 md:py-3.5
                bg-primary text-white backdrop-blur-xl 
                rounded-full shadow-[0_8px_32px_rgba(38,23,12,0.3)]
                transition-all text-[11px] md:text-xs font-black uppercase tracking-widest"
            >
              <span className="material-symbols-outlined text-lg md:text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
              <span className="hidden sm:inline">Checkout</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.header>

  );
}
