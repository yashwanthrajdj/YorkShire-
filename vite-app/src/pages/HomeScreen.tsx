import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

const allProducts = [
  {
    id: 1,
    name: 'Midnight Truffle',
    category: 'Cakes',
    description: '500g • Rich & Velvety',
    price: '$24.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZNeydEOVpMK_wUoapvZeVizrvgntXkdZb_emDkI5frQif9u1ZT4EbXUoEsIRfF6xM5MgssUr_xWL1cBB4yr-6dHJDsG9Q8-9lKLnXMzf9ZQAcZ-mlwF4ABD70EeMq5W68T4asX_8GVrrcVxqFrXeawv395jfXhku5xoxBZsWFUonCN9KyAWBptg4hvB-gz5flu93aj3p34YfIjdbHXkd02_XDKtNuQTfo_NLvKpqX1R8331NpcPWp0C-GgUQ2mKumqhJW9akEdv0'
  },
  {
    id: 2,
    name: 'Country Sourdough',
    category: 'Breads',
    description: '800g • 24hr Fermented',
    price: '$8.50',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvfLXDGlp_Ns1Jb6OXuA4FQeewMnmhlgmEO_n3nYbH3RlO0sB8_DLskfESDnCcND34YaSYGLCIFiJ7EkLSRQYF3wZo89XU01Y4DnOoYFfWtb1i6dRkixmWq3wpDg3tnoPoOGQPR1uirCB2xvXz_ljau8dG_6lmt3ZLmCbgsE_HETTOBJA5_yG8kmEoUvY3EkliSS68Ot4oN2t6g4ga6o9upPLVFTzuHIeIIwu5dRqyWYycrwTUfg8Iwpya93bO2DcHecFDZjmQqHQ'
  },
  {
    id: 3,
    name: 'Parisian Macarons',
    category: 'Cookies',
    description: '6 pcs • Pistachio & Rose',
    price: '$12.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgr5XoCydahVwdvzuW_7uJyBMdAdysh0fDCHpQrotyJ-aMZ220K42oNulJ4DvLMW9FqzjAFuvG5prh3Wrd9rm_X__RNsohSboGPARhdTfmUNzHmAIeYb7nfb4AG5aMYIhWW0BtqOTabLB1oYsQQL1P4LZpoHYYBOXzHdObBX4_GMLCnhmpIb-2af80eUtDSmuPxGMZXlrwHdp5_2NGfcCzGhgcLcdZLwU4Y-qKbqQh-6eRFJyL81KsTtrZpSsCbeG6VA7UDowL-0'
  },
  {
    id: 4,
    name: 'Butter Croissant',
    category: 'Pastries',
    description: '150g • Flaky & Golden',
    price: '$4.50',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCZYDcWdssNtV-sgGw-K3SiXqXuH3tVUlUSPf8BKTMnrfS_ssyLcgjo0rCN9gd2Sep_FXuzSZumxViOxTWjkUyXHjAAljneybXOaeSpPtkK3Zl4ltsUAFD7EqJqh_JBA-HJvZQtJXcYsue8lCnjwiCkyJQ7BRAuk4FlnisfOP7Fu4vt2MBScYjRXta6HiWX0y7ezVtYGi1AMdNEzT5DfKW-GszaVKVpsxebtQy-DRUIs3vuNaw1IpyU5lhIAe_jYij27IGuE9817Lw'
  },
  {
    id: 5,
    name: 'Velvet Muffin',
    category: 'Muffin Cakes',
    description: '200g • Cream Cheese Top',
    price: '$5.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZNeydEOVpMK_wUoapvZeVizrvgntXkdZb_emDkI5frQif9u1ZT4EbXUoEsIRfF6xM5MgssUr_xWL1cBB4yr-6dHJDsG9Q8-9lKLnXMzf9ZQAcZ-mlwF4ABD70EeMq5W68T4asX_8GVrrcVxqFrXeawv395jfXhku5xoxBZsWFUonCN9KyAWBptg4hvB-gz5flu93aj3p34YfIjdbHXkd02_XDKtNuQTfo_NLvKpqX1R8331NpcPWp0C-GgUQ2mKumqhJW9akEdv0'
  },
  {
    id: 6,
    name: 'Chocolate Chip Cookie',
    category: 'Cookies',
    description: '100g • Sea Salt Finish',
    price: '$3.50',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCgr5XoCydahVwdvzuW_7uJyBMdAdysh0fDCHpQrotyJ-aMZ220K42oNulJ4DvLMW9FqzjAFuvG5prh3Wrd9rm_X__RNsohSboGPARhdTfmUNzHmAIeYb7nfb4AG5aMYIhWW0BtqOTabLB1oYsQQL1P4LZpoHYYBOXzHdObBX4_GMLCnhmpIb-2af80eUtDSmuPxGMZXlrwHdp5_2NGfcCzGhgcLcdZLwU4Y-qKbqQh-6eRFJyL81KsTtrZpSsCbeG6VA7UDowL-0'
  }
];

const categories = [
  { label: 'All Items', icon: 'apps' },
  { label: 'Cakes', icon: 'cake' },
  { label: 'Cookies', icon: 'cookie' },
  { label: 'Muffin Cakes', icon: 'muffin' },
  { label: 'Pastries', icon: 'bakery_dining' },
  { label: 'Cupcakes', icon: 'muffin' },
  { label: 'Breads', icon: 'breakfast_dining' }
];

function getCategoryIcon(category: string) {
  const map: Record<string, string> = {
    'Cakes': 'cake',
    'Cookies': 'cookie',
    'Breads': 'breakfast_dining',
    'Pastries': 'bakery_dining',
    'Muffin Cakes': 'muffin',
    'Cupcakes': 'muffin'
  };
  return map[category] || 'cake';
}

export default function HomeScreen() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [showTopNav, setShowTopNav] = useState(true);
  const [copied, setCopied] = useState(false);
  const [heroTapped, setHeroTapped] = useState(false);
  const lastScrollY = useRef(0);

  // Dynamic scroll-based top nav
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

  // Filter products by category
  const filteredProducts = activeCategory === 'All Items'
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  // Copy coupon code
  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText('NBH15');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Hero image interactive motion values
  const heroX = useMotionValue(0);
  const heroY = useMotionValue(0);
  const rotateX = useTransform(heroY, [-100, 100], [8, -8]);
  const rotateY = useTransform(heroX, [-100, 100], [-8, 8]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    heroX.set(e.clientX - rect.left - rect.width / 2);
    heroY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleHeroMouseLeave = () => {
    heroX.set(0);
    heroY.set(0);
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-fixed-dim selection:text-on-secondary-fixed min-h-screen bg-[url('https://www.transparenttextures.com/patterns/sandpaper.png')]">
      
      {/* ═══════════ DYNAMIC FLOATING TOP NAVBAR ═══════════ */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: showTopNav ? 0 : -120, opacity: showTopNav ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-3 md:pt-4 px-3 md:px-6"
      >
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto gap-3">
          
          {/* ── Name Pill (floating, transparent) ── */}
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            onClick={() => navigate('/profile')}
            className="pointer-events-auto flex items-center gap-2.5 md:gap-3 px-3 py-2 md:px-4 md:py-2.5
              bg-transparent backdrop-blur-2xl 
              rounded-full shadow-[0_4px_24px_rgba(61,43,31,0.08)] 
              border border-white/30
              cursor-pointer transition-shadow hover:shadow-[0_8px_32px_rgba(61,43,31,0.12)]"
          >
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-surface-container-highest overflow-hidden ring-2 ring-white/40 flex-shrink-0">
              <img
                alt="User profile photo"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXe9-NKKqr9hZ-UN_09VZ_Xw2Dw3QXH1tar7WP0LO5Ph5FxyLvQmFKfxKu78lYGWzJ1oaW1aRI7Qn6mTazd5v4i38u_6oRbwoTQUKFP-hHPsrZl3O45IDXSzE4N3In_hBCQm3_ohZd4zjb7yKiQGwAU6PgXyHEQn_aCZIU7cmrXoVU8qWGF7FZtGMUDS057mC9bqR3Dm3pYSeQ6em4mmA7HWbZflUtpkPcAEEtzVRnC3Ixc5TsaUeLjz6XbwueWJuwnK0o4POrYZU"
              />
            </div>
            <div className="min-w-0 pr-2">
              <p className="text-[9px] md:text-[10px] font-label uppercase tracking-widest text-on-surface-variant/70 font-bold leading-none mb-0.5">Welcome back</p>
              <h1 className="font-headline font-extrabold text-base md:text-lg lg:text-xl text-primary tracking-tight truncate leading-tight">Chef Neha</h1>
            </div>
          </motion.div>

          {/* ── Right: Notification + Shop (separate floating) ── */}
          <div className="flex items-center gap-2.5 md:gap-3">
            {/* Notification — transparent, no bg */}
            <motion.button
              whileHover={{ scale: 1.12, rotate: 12 }}
              whileTap={{ scale: 0.9 }}
              className="pointer-events-auto relative w-10 h-10 md:w-11 md:h-11 flex items-center justify-center
                bg-transparent backdrop-blur-2xl
                rounded-full border border-white/30 shadow-[0_4px_24px_rgba(61,43,31,0.08)]
                text-primary transition-all"
            >
              <span className="material-symbols-outlined text-xl md:text-[22px]">notifications</span>
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white/60 animate-pulse" />
            </motion.button>

            {/* Shop Pill — keeps gradient for CTA prominence */}
            <motion.button
              whileHover={{ scale: 1.06, y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => navigate('/cart')}
              className="pointer-events-auto flex items-center gap-1.5 md:gap-2 px-4 py-2.5 md:px-5 md:py-3
                bg-gradient-to-r from-[#3d2b1f]/90 to-[#885200]/90 backdrop-blur-xl text-white 
                rounded-full shadow-[0_4px_24px_rgba(61,43,31,0.20)]
                transition-all text-[10px] md:text-xs font-black uppercase tracking-widest"
            >
              <span className="material-symbols-outlined text-base md:text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
              <span className="hidden sm:inline">Shop</span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      <main className="pt-20 md:pt-24 pb-28 md:pb-32 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 space-y-8 md:space-y-12">
        
        {/* ═══════════ HERO PROMOTIONAL BANNER ═══════════ */}
        <motion.section
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          onTouchStart={() => setHeroTapped(true)}
          onTouchEnd={() => setTimeout(() => setHeroTapped(false), 500)}
          className="relative overflow-hidden rounded-3xl bg-caramel-crust p-6 md:p-12 lg:p-16 text-on-primary ring-1 ring-white/20 ring-inset shadow-2xl cursor-pointer"
          style={{ perspective: 1000 }}
        >
          <div className="relative z-10 max-w-lg">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="font-label text-[10px] md:text-xs uppercase tracking-[0.4em] opacity-70 mb-2 md:mb-4 font-black"
            >
              Exclusive Offer
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-headline text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.1] mb-6 md:mb-8 tracking-tighter"
            >
              15% Off Your <br className="hidden sm:block"/> First Order
            </motion.h2>

            {/* Coupon Code — Click to Copy */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyCoupon}
              className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 md:px-8 py-3 md:py-4 rounded-xl border border-white/20 mb-8 md:mb-12 cursor-pointer group relative"
            >
              <span className="font-mono text-xl md:text-3xl tracking-widest font-black">NBH15</span>
              <span className="material-symbols-outlined text-sm md:text-base opacity-60 group-hover:opacity-100 transition-opacity">
                {copied ? 'check_circle' : 'content_copy'}
              </span>
              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -bottom-10 left-0 text-[9px] font-black uppercase tracking-widest text-white/90 bg-black/40 px-4 py-1.5 rounded-full backdrop-blur-md"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              whileHover={{ x: 8 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/menu')}
              className="group flex items-center gap-3 w-fit bg-white text-primary px-8 md:px-10 py-4 md:py-5 text-xs md:text-sm font-black uppercase tracking-[0.2em] hover:bg-white/90 transition-all rounded-2xl shadow-2xl"
            >
              Shop Now
              <span className="material-symbols-outlined text-base md:text-lg group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </motion.button>
          </div>

          {/* Interactive Croissant / Pastry Image */}
          <motion.div
            style={{ rotateX, rotateY }}
            animate={heroTapped ? { scale: [1, 1.1, 1], rotate: [15, 0, 15] } : { rotate: 15 }}
            transition={heroTapped ? { duration: 0.5 } : { duration: 0.3 }}
            whileHover={{ scale: 1.05, rotate: 10 }}
            className="absolute -right-12 sm:-right-16 -bottom-12 sm:-bottom-16 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[450px] lg:h-[450px] opacity-20 sm:opacity-30 md:opacity-40"
          >
            <img
              alt="Artisan Pastries"
              className="w-full h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZYDcWdssNtV-sgGw-K3SiXqXuH3tVUlUSPf8BKTMnrfS_ssyLcgjo0rCN9gd2Sep_FXuzSZumxViOxTWjkUyXHjAAljneybXOaeSpPtkK3Zl4ltsUAFD7EqJqh_JBA-HJvZQtJXcYsue8lCnjwiCkyJQ7BRAuk4FlnisfOP7Fu4vt2MBScYjRXta6HiWX0y7ezVtYGi1AMdNEzT5DfKW-GszaVKVpsxebtQy-DRUIs3vuNaw1IpyU5lhIAe_jYij27IGuE9817Lw"
            />
          </motion.div>
        </motion.section>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 md:gap-6 py-2 md:py-4">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
          <span className="material-symbols-outlined text-secondary/30 text-lg md:text-xl animate-pulse">grain</span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        </div>

        {/* ═══════════ SCROLLING CATEGORY MARQUEE ═══════════ */}
        <section className="space-y-3 overflow-hidden">
          {/* Marquee — auto-scrolling clickable categories */}
          <div className="relative overflow-hidden py-1">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#fdf9f2] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#fdf9f2] to-transparent z-10 pointer-events-none" />
            
            <div className="marquee-container flex">
              <div className="marquee-track flex gap-3 animate-marquee">
                {[...categories, ...categories].map((cat, i) => {
                  const isActive = activeCategory === cat.label;
                  return (
                    <motion.button
                      key={`${cat.label}-${i}`}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => setActiveCategory(cat.label)}
                      className={`flex-none px-5 py-2.5 rounded-full text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 border whitespace-nowrap ${
                        isActive
                          ? 'bg-[#3d2b1f] text-white border-[#3d2b1f] shadow-lg'
                          : 'bg-white/80 text-[#3d2b1f] border-[#3d2b1f]/10 hover:border-[#885200]/30 hover:bg-white'
                      }`}
                    >
                      <span className="material-symbols-outlined text-sm">{cat.icon}</span>
                      {cat.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════ BEST SELLERS (FILTERED) ═══════════ */}
        <section className="space-y-6 md:space-y-8">
          <div className="flex justify-between items-end px-1 md:px-2">
            <div>
              <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary tracking-tight">
                {activeCategory === 'All Items' ? 'Best Sellers' : activeCategory}
              </h3>
              <p className="text-secondary text-[10px] md:text-xs font-bold uppercase tracking-widest mt-1 opacity-70">
                {activeCategory === 'All Items' ? 'Hand-curated favorites' : `Explore our ${activeCategory.toLowerCase()}`}
              </p>
            </div>
            <motion.button
              whileHover={{ x: 5 }}
              onClick={() => navigate('/menu')}
              className="flex items-center gap-1 md:gap-2 text-secondary text-[10px] md:text-xs font-black uppercase tracking-widest border-b-2 border-secondary/20 pb-1"
            >
              Explore All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </motion.button>
          </div>

          {/* Responsive Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8"
            >
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
               <motion.div
  key={product.id}
  layout
  whileHover={{ y: -6 }}
  onClick={() => navigate(`/product/${product.id}`)}
  className="group cursor-pointer bg-white/70 backdrop-blur-xl rounded-3xl 
  border border-secondary/10 shadow-lg hover:shadow-2xl transition-all 
  flex flex-col overflow-hidden"
>
  {/* IMAGE */}
  <div className="w-full aspect-[4/3] overflow-hidden flex-shrink-0">
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
    />
  </div>

  {/* CONTENT */}
  <div className="flex flex-col justify-between flex-1 p-4 md:p-5 gap-3">

    {/* CATEGORY */}
    <div className="flex justify-between items-center">
      <span className="flex items-center gap-1.5 bg-secondary/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase whitespace-nowrap">
        <span className="material-symbols-outlined text-sm">
          {getCategoryIcon(product.category)}
        </span>
        {product.category}
      </span>
    </div>

    {/* TITLE */}
    <h4 className="font-headline font-black text-primary text-lg md:text-xl leading-tight line-clamp-1 min-h-[24px]">
      {product.name}
    </h4>

    {/* DESCRIPTION */}
    <p className="text-xs text-on-surface-variant/70 line-clamp-2 leading-relaxed min-h-[36px]">
      {product.description}
    </p>

    {/* FOOTER */}
    <div className="flex items-center justify-between mt-2">
      <div className="flex flex-col">
        <span className="text-[9px] uppercase text-secondary/40 font-bold tracking-wider">
          Price
        </span>
        <span className="text-lg font-black text-primary">
          {product.price}
        </span>
      </div>

      <motion.button
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.1 }}
        onClick={(e) => {
          e.stopPropagation();
          navigate('/cart');
        }}
        className="w-11 h-11 rounded-xl bg-primary text-white flex items-center justify-center shadow-md"
      >
        <span className="material-symbols-outlined">add_shopping_cart</span>
      </motion.button>
    </div>

  </div>
</motion.div>
                ))
              ) : (
                <div className="col-span-full text-center py-16 space-y-4">
                  <span className="material-symbols-outlined text-5xl text-secondary/30">search_off</span>
                  <p className="text-secondary/60 font-medium text-sm">No items in this category yet</p>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveCategory('All Items')}
                    className="text-xs font-bold uppercase tracking-widest text-primary underline underline-offset-4"
                  >
                    View all items
                  </motion.button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* ═══════════ TESTIMONIAL ═══════════ */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-surface-container-high rounded-xl md:rounded-sm p-6 md:p-8 text-center space-y-3 md:space-y-4 border-y border-secondary/10 relative overflow-hidden"
          style={{ backgroundImage: "radial-gradient(circle at center, transparent 0%, rgba(136, 82, 0, 0.03) 100%)" }}
        >
          <div className="flex justify-center gap-1 text-secondary">
            {[1,2,3,4,5].map(i => (
              <span key={i} className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="font-headline italic text-base md:text-lg text-primary-container leading-relaxed max-w-lg mx-auto">
            "The sourdough here is a revelation. Every crust tells a story of craftsmanship and patience."
          </p>
          <p className="font-label text-[10px] md:text-xs uppercase tracking-[0.2em] text-on-surface-variant">— Julian V., Food Critic</p>
        </motion.section>
      </main>

      <BottomNav />
    </div>
  );
}
