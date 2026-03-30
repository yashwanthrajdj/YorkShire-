import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface TopNavProps {
  title: string;
  showBack?: boolean;
  showShop?: boolean;
  showNotification?: boolean;
}

export default function TopNav({
  title,
  showBack = false,
  showShop = true,
  showNotification = true
}: TopNavProps) {
  const navigate = useNavigate();

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 28 }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 pointer-events-none md:px-8"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="pointer-events-auto flex min-w-0 items-center gap-3 rounded-full border border-white/35 bg-white/12 px-3 py-2.5 text-primary shadow-[0_10px_40px_rgba(61,43,31,0.12)] backdrop-blur-2xl">
          {showBack ? (
            <button
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-primary shadow-sm transition-colors hover:bg-white"
              aria-label="Go back"
            >
              <span className="material-symbols-outlined text-xl">arrow_back</span>
            </button>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel-crust text-white shadow-sm">
              <span className="material-symbols-outlined text-xl">bakery_dining</span>
            </div>
          )}

          <div className="min-w-0">
            <h1 className="truncate font-headline text-base font-black tracking-tight md:text-lg">{title}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {showNotification && (
            <button
              className="pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full border border-white/35 bg-white/12 text-primary shadow-[0_10px_40px_rgba(61,43,31,0.12)] backdrop-blur-2xl transition-transform hover:scale-105"
              aria-label="Notifications"
            >
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full border-2 border-white/60 bg-red-500" />
            </button>
          )}

          {showShop && (
            <button
              onClick={() => navigate('/cart')}
              className="pointer-events-auto flex items-center gap-2 rounded-full border border-white/20 bg-primary/90 px-4 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-white shadow-[0_12px_36px_rgba(38,23,12,0.28)] backdrop-blur-2xl transition-transform hover:scale-[1.02] md:px-5"
            >
              <span
                className="material-symbols-outlined text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                shopping_bag
              </span>
              <span className="hidden sm:inline">Cart</span>
            </button>
          )}
        </div>
      </div>
    </motion.header>
  );
}
