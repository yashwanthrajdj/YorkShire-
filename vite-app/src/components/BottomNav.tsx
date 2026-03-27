import { NavLink, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/home', icon: 'home', label: 'Home' },
  { path: '/menu', icon: 'restaurant_menu', label: 'Menu' },
  { path: '/cart', icon: 'shopping_cart', label: 'Cart' },
  { path: '/orders', icon: 'receipt_long', label: 'Orders' },
  { path: '/profile', icon: 'person', label: 'Profile' }
];

export default function BottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-4 px-4 pointer-events-none md:pb-6">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 25, delay: 0.2 }}
        className="pointer-events-auto flex items-center justify-around
          w-full max-w-[360px] md:max-w-[440px] lg:max-w-[480px]
          px-2 py-1.5 md:px-4 md:py-2
          bg-white/95 dark:bg-stone-900/95
          backdrop-blur-xl 
          rounded-[24px] md:rounded-full 
          shadow-[0_8px_32px_rgba(61,43,31,0.18),0_0_0_1px_rgba(61,43,31,0.04)]"
      >
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="relative flex flex-col items-center justify-center py-1.5 px-3 md:px-4 transition-all duration-300"
            >
              <motion.div
                whileTap={{ scale: 0.85 }}
                className="relative flex flex-col items-center gap-0.5"
              >
                {/* Active Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="navActiveBackground"
                    className="absolute -inset-x-3 -inset-y-1.5 bg-[#3d2b1f] rounded-2xl -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                
                <span
                  className={`material-symbols-outlined text-[22px] md:text-2xl transition-colors duration-300 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#3d2b1f] dark:text-[#f1ede6]'
                  }`}
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span
                  className={`text-[8px] md:text-[9px] uppercase tracking-[0.06em] font-extrabold transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-[#3d2b1f]/80 dark:text-[#f1ede6]/80'
                  }`}
                >
                  {item.label}
                </span>
              </motion.div>
            </NavLink>
          );
        })}
      </motion.div>
    </nav>
  );
}
