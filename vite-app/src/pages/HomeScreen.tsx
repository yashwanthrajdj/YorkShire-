import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { useNavigate } from 'react-router-dom';
import { formatInr } from '../lib/format';
import { useProducts } from '../context/ProductContext';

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
    Cakes: 'cake',
    Cookies: 'cookie',
    Breads: 'breakfast_dining',
    Pastries: 'bakery_dining',
    'Muffin Cakes': 'muffin',
    Cupcakes: 'muffin'
  };
  return map[category] || 'cake';
}

export default function HomeScreen() {
  const { products } = useProducts();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [copied, setCopied] = useState(false);

  const filteredProducts =
    activeCategory === 'All Items'
      ? products
      : products.filter((p) => p.category === activeCategory);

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

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed bg-[url('https://www.transparenttextures.com/patterns/sandpaper.png')]">
      <TopNav title="Home" />

      <main className="mx-auto max-w-7xl space-y-8 px-4 pb-28 pt-24 md:space-y-12 md:px-6 md:pt-28 lg:px-8">
        <motion.section
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative overflow-hidden rounded-3xl bg-caramel-crust p-6 text-on-primary ring-1 ring-white/20 ring-inset shadow-2xl md:p-12 lg:p-16"
        >
          <div className="relative z-10 max-w-lg">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-2 font-label text-[10px] font-black uppercase tracking-[0.4em] opacity-70 md:mb-4 md:text-xs"
            >
              Exclusive Offer
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mb-6 font-headline text-2xl font-black leading-[1.1] tracking-tighter sm:text-4xl md:mb-8 md:text-5xl lg:text-6xl"
            >
              15% Off Your <br className="hidden sm:block" /> First Order
            </motion.h2>

            <motion.div
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCopyCoupon}
              className="group relative mb-8 inline-flex cursor-pointer items-center gap-3 rounded-xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur-md md:mb-12 md:px-8 md:py-4"
            >
              <span className="font-mono text-xl font-black tracking-widest md:text-3xl">NBH15</span>
              <span className="material-symbols-outlined text-sm opacity-60 transition-opacity group-hover:opacity-100 md:text-base">
                {copied ? 'check_circle' : 'content_copy'}
              </span>
              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute -bottom-10 left-0 rounded-full bg-black/40 px-4 py-1.5 text-[9px] font-black uppercase tracking-widest text-white/90 backdrop-blur-md"
                  >
                    Copied
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              whileHover={{ x: 8 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/menu')}
              className="group flex w-fit items-center gap-3 rounded-2xl bg-white px-8 py-4 text-xs font-black uppercase tracking-[0.2em] text-primary shadow-2xl transition-all hover:bg-white/90 md:px-10 md:py-5 md:text-sm"
            >
              Shop Now
              <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-2 md:text-lg">
                arrow_forward
              </span>
            </motion.button>
          </div>

          <motion.div
            animate={{ rotate: [14, 10, 14] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-12 -right-12 h-48 w-48 opacity-20 sm:-right-16 sm:h-64 sm:w-64 sm:opacity-30 md:-bottom-16 md:h-80 md:w-80 md:opacity-40 lg:h-[430px] lg:w-[430px]"
          >
            <img
              alt="Artisan Pastries"
              className="h-full w-full rounded-[2rem] object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZYDcWdssNtV-sgGw-K3SiXqXuH3tVUlUSPf8BKTMnrfS_ssyLcgjo0rCN9gd2Sep_FXuzSZumxViOxTWjkUyXHjAAljneybXOaeSpPtkK3Zl4ltsUAFD7EqJqh_JBA-HJvZQtJXcYsue8lCnjwiCkyJQ7BRAuk4FlnisfOP7Fu4vt2MBScYjRXta6HiWX0y7ezVtYGi1AMdNEzT5DfKW-GszaVKVpsxebtQy-DRUIs3vuNaw1IpyU5lhIAe_jYij27IGuE9817Lw"
            />
          </motion.div>
        </motion.section>

        <div className="flex items-center justify-center gap-4 py-2 md:gap-6 md:py-4">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
          <span className="material-symbols-outlined animate-pulse text-lg text-secondary/30 md:text-xl">
            grain
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        </div>

        <section className="space-y-3 overflow-hidden">
          <div className="relative overflow-hidden py-1">
            <div className="pointer-events-none absolute left-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-r from-[#fdf9f2] to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 bottom-0 z-10 w-12 bg-gradient-to-l from-[#fdf9f2] to-transparent" />

            <div className="flex">
              <div className="animate-marquee flex gap-3">
                {[...categories, ...categories].map((cat, i) => {
                  const isActive = activeCategory === cat.label;
                  return (
                    <motion.button
                      key={`${cat.label}-${i}`}
                      whileTap={{ scale: 0.93 }}
                      onClick={() => setActiveCategory(cat.label)}
                      className={`flex-none whitespace-nowrap rounded-full border px-5 py-2.5 text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${
                        isActive
                          ? 'border-[#3d2b1f] bg-[#3d2b1f] text-white shadow-lg'
                          : 'border-[#3d2b1f]/10 bg-white/80 text-[#3d2b1f] hover:border-[#885200]/30 hover:bg-white'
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

        <section className="space-y-6 md:space-y-8">
          <div className="flex items-end justify-between px-1 md:px-2">
            <div>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-primary md:text-3xl">
                {activeCategory === 'All Items' ? 'Best Sellers' : activeCategory}
              </h3>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-secondary opacity-70 md:text-xs">
                {activeCategory === 'All Items'
                  ? 'Hand-curated favorites'
                  : `Explore our ${activeCategory.toLowerCase()}`}
              </p>
            </div>
            <motion.button
              whileHover={{ x: 5 }}
              onClick={() => navigate('/menu')}
              className="flex items-center gap-1 border-b-2 border-secondary/20 pb-1 text-[10px] font-black uppercase tracking-widest text-secondary md:gap-2 md:text-xs"
            >
              Explore All
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </motion.button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 md:gap-8"
            >
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <motion.div
                    key={product.id}
                    layout
                    whileHover={{ y: -6 }}
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-secondary/10 bg-white/70 shadow-lg backdrop-blur-xl transition-all hover:shadow-2xl"
                  >
                    <div className="aspect-[4/3] w-full flex-shrink-0 overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-3 p-4 md:p-5">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-secondary/10 px-3 py-1 text-[10px] font-bold uppercase">
                          <span className="material-symbols-outlined text-sm">
                            {getCategoryIcon(product.category)}
                          </span>
                          {product.category}
                        </span>
                      </div>

                      <h4 className="min-h-[24px] line-clamp-1 font-headline text-lg font-black leading-tight text-primary md:text-xl">
                        {product.name}
                      </h4>

                      <p className="min-h-[36px] line-clamp-2 text-xs leading-relaxed text-on-surface-variant/70">
                        {product.description}
                      </p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-secondary/40">
                            Price
                          </span>
                          <span className="text-lg font-black text-primary">
                            {formatInr(product.price)}
                          </span>
                        </div>

                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          whileHover={{ scale: 1.08 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/product/${product.id}`);
                          }}
                          className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white shadow-md"
                        >
                          <span className="material-symbols-outlined">add_shopping_cart</span>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full space-y-4 py-16 text-center">
                  <span className="material-symbols-outlined text-5xl text-secondary/30">
                    search_off
                  </span>
                  <p className="text-sm font-medium text-secondary/60">
                    No items in this category yet
                  </p>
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

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-xl border-y border-secondary/10 bg-surface-container-high p-6 text-center space-y-3 md:rounded-sm md:p-8 md:space-y-4"
          style={{
            backgroundImage:
              'radial-gradient(circle at center, transparent 0%, rgba(136, 82, 0, 0.03) 100%)'
          }}
        >
          <div className="flex justify-center gap-1 text-secondary">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                star
              </span>
            ))}
          </div>
          <p className="mx-auto max-w-lg font-headline text-base italic leading-relaxed text-primary-container md:text-lg">
            "The sourdough here is a revelation. Every crust tells a story of craftsmanship and patience."
          </p>
          <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant md:text-xs">
            Julian V., Food Critic
          </p>
        </motion.section>
      </main>

      <BottomNav />
    </div>
  );
}
