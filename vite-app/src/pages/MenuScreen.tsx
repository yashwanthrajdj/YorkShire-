import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import { useNavigate } from 'react-router-dom';

const categories = ['All', 'Cakes', 'Cookies', 'Pastries', 'Cupcakes', 'Muffin Cakes', 'Breads'];

const products = [
  { id: 4, name: 'Artisan Sourdough', desc: '800g · Fermented 24h', price: '£4.50', image: '🥖', tag: '✨ New', tagColor: 'bg-tertiary-container text-on-tertiary-container', category: 'Breads' },
  { id: 2, name: 'French Croissant', desc: 'Butter-Laminated', price: '£2.75', image: '🥐', tag: '🔥 Hot', tagColor: 'bg-[#93000a] text-white', category: 'Pastries' },
  { id: 5, name: 'Velvet Cupcake', desc: 'Cream Cheese Frosting', price: '£3.20', image: '🧁', category: 'Cupcakes' },
  { id: 6, name: 'Choco Sea Salt', desc: '72% Dark Chocolate', price: '£1.50', image: '🍪', tag: '✨ New', tagColor: 'bg-tertiary-container text-on-tertiary-container', category: 'Cookies' },
  { id: 7, name: 'Brioche Donut', desc: 'Glazed & Fluffy', price: '£3.00', image: '🍩', category: 'Pastries' },
  { id: 8, name: 'Soft Pretzel', desc: 'Coarse Grain Salt', price: '£2.20', image: '🥨', tag: '🔥 Hot', tagColor: 'bg-[#93000a] text-white', category: 'Breads' },
  { id: 9, name: 'Red Velvet Cake', desc: 'Layered Cream Cheese', price: '£18.00', image: '🎂', category: 'Cakes' },
  { id: 10, name: 'Blueberry Muffin', desc: 'Fresh Blueberries', price: '£3.80', image: '🧁', category: 'Muffin Cakes' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function MenuScreen() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  // Filter by category and search
  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const updateQuantity = (id: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-fixed selection:text-on-secondary-fixed-variant min-h-screen">
      {/* Dynamic Floating TopAppBar */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none pt-4 px-4 md:px-8"
      >
        <div className="flex justify-between items-center w-full max-w-7xl mx-auto gap-4">
          
          {/* ── Brand Pill ── */}
          <motion.div
            whileHover={{ y: -2, scale: 1.02 }}
            className="pointer-events-auto flex items-center gap-2 md:gap-3 px-4 py-2.5 md:px-6 md:py-3
              bg-white/80 dark:bg-stone-900/80 backdrop-blur-2xl 
              rounded-full shadow-[0_8px_32px_rgba(61,43,31,0.12)] 
              border border-white/40
              cursor-pointer transition-shadow hover:shadow-[0_12px_40px_rgba(61,43,31,0.18)]"
          >
            <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-caramel-crust flex items-center justify-center p-1.5 shadow-sm -ml-1">
              <span className="material-symbols-outlined text-white text-lg md:text-xl">bakery_dining</span>
            </div>
            <h1 className="font-headline font-black text-base md:text-lg lg:text-xl text-primary tracking-tight">Menu</h1>
          </motion.div>

          {/* ── Right Side ── */}
          <div className="flex items-center gap-3">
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
          </div>
        </div>
      </motion.header>

      <main className="pt-24 md:pt-28 pb-32 max-w-7xl mx-auto px-4 md:px-8">
        {/* Search Section */}
        <section className="mb-8 max-w-2xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-secondary/40 group-focus-within:text-primary transition-colors">
              <span className="material-symbols-outlined text-xl md:text-2xl">search</span>
            </div>
            <input
              className="w-full bg-white/60 backdrop-blur-sm border-2 border-secondary/5 focus:border-primary/20 focus:bg-white text-on-surface py-4 md:py-5 pl-14 pr-6 rounded-2xl transition-all placeholder:text-secondary/30 font-medium outline-none shadow-sm focus:shadow-xl text-sm md:text-base"
              placeholder="Search our fresh collections..."
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </section>

        {/* Category Filters */}
        <section className="mb-10 overflow-x-auto no-scrollbar flex justify-start md:justify-center items-center gap-6 md:gap-10 py-2 border-b border-secondary/5 px-2">
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <motion.button
                key={cat}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`flex-shrink-0 font-black tracking-[0.2em] text-[10px] md:text-[11px] uppercase pb-3 transition-all relative ${
                  isActive
                    ? 'text-primary'
                    : 'text-secondary/40 hover:text-primary'
                }`}
              >
                {cat}
                {isActive && (
                  <motion.div
                    layoutId="menuActiveTab"
                    className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                  />
                )}
              </motion.button>
            );
          })}
        </section>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.section
            key={activeCategory + searchQuery}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8"
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const qty = quantities[product.id] || 0;
                return (
                  <motion.div
                    key={product.id}
                    variants={itemVariants}
                    layout
                    whileHover={{ y: -4 }}
                    className="group flex flex-col bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-secondary/10"
                  >
                    {/* Image area */}
                    <div className="relative aspect-square sm:aspect-video bg-surface-container-low flex items-center justify-center overflow-hidden flex-shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary-container/10 to-secondary-container/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      <span className="text-5xl md:text-6xl z-10 drop-shadow-2xl transform group-hover:scale-110 transition-transform duration-700 ease-out">{product.image}</span>
                      
                      {product.tag && (
                        <div className={`absolute top-3 left-3 px-3 py-1 ${product.tagColor} rounded-xl flex items-center gap-1.5 shadow-xl backdrop-blur-xl border border-white/20`}>
                          <span className="material-symbols-outlined text-[10px]">{product.tag.includes('New') ? 'auto_awesome' : 'local_fire_department'}</span>
                          <span className="text-[9px] font-black uppercase tracking-[0.2em]">{product.tag.split(' ')[1]}</span>
                        </div>
                      )}

                      {/* Quantity Toggle Overlay */}
                      <div className="absolute right-3 bottom-3 flex flex-col gap-2 z-20">
                        <motion.button
                          whileTap={{ scale: 0.85 }}
                          onClick={(e) => { e.stopPropagation(); updateQuantity(product.id, 1); }}
                          className="w-10 h-10 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl flex items-center justify-center text-primary hover:bg-white transition-colors border border-secondary/5"
                        >
                          <span className="material-symbols-outlined text-xl">add</span>
                        </motion.button>
                        {qty > 0 && (
                          <>
                            <div className="w-10 h-10 bg-primary text-white rounded-xl shadow-2xl flex items-center justify-center font-black text-xs md:text-sm border border-primary/20">
                              {qty}
                            </div>
                            <motion.button
                              whileTap={{ scale: 0.85 }}
                              onClick={(e) => { e.stopPropagation(); updateQuantity(product.id, -1); }}
                              className="w-10 h-10 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl flex items-center justify-center text-primary hover:bg-white transition-colors border border-secondary/5"
                            >
                              <span className="material-symbols-outlined text-xl">remove</span>
                            </motion.button>
                          </>
                        )}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-5 md:p-6 lg:p-7 flex flex-col flex-1 gap-4">
                      <div className="flex flex-col gap-1">
                        <div className="flex justify-between items-start gap-4">
                          <h3 className="font-headline text-xl md:text-2xl font-black text-primary tracking-tighter leading-none line-clamp-1 flex-1">{product.name}</h3>
                          <span className="font-black text-primary text-xl tracking-tighter shrink-0">{product.price}</span>
                        </div>
                        <p className="text-[10px] md:text-xs text-secondary/60 font-bold uppercase tracking-[0.2em]">{product.category}</p>
                      </div>
                      
                      <p className="text-[11px] md:text-sm text-on-surface-variant/70 font-medium line-clamp-2 leading-relaxed h-auto md:h-10">{product.desc}</p>
                      
                      <div className="pt-4 mt-auto">
                        <motion.button
                          whileHover={{ scale: 1.02, y: -2 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={(e) => { e.stopPropagation(); navigate('/cart'); }}
                          className={`w-full py-4 md:py-5 rounded-2xl font-black text-[11px] md:text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-3 transition-all shadow-2xl ${
                            qty > 0 
                            ? 'bg-primary text-white shadow-primary/30 ring-4 ring-primary/10' 
                            : 'bg-surface-container-highest text-secondary hover:bg-secondary/10 border border-secondary/5'
                          }`}
                        >
                          <span className="material-symbols-outlined text-lg md:text-xl" style={{ fontVariationSettings: qty > 0 ? "'FILL' 1" : "" }}>
                            {qty > 0 ? 'check_circle' : 'local_shipping'}
                          </span>
                          {qty > 0 ? `Reserve ${qty} for Dispatch` : 'Reserve for Dispatch'}
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-16 space-y-4"
              >
                <span className="material-symbols-outlined text-5xl text-secondary/30">search_off</span>
                <p className="text-secondary/60 font-medium text-sm">No items found</p>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                  className="text-xs font-bold uppercase tracking-widest text-primary underline underline-offset-4"
                >
                  Clear filters
                </motion.button>
              </motion.div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>
  );
}
