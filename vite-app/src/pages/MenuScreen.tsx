import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { formatInr } from '../lib/format';
import useGsapScrollReveal from '../hooks/useGsapScrollReveal';

import { useProducts } from '../context/ProductContext';

const categories = ['All', 'Cakes', 'Cookies', 'Pastries', 'Cupcakes', 'Muffin Cakes', 'Breads'];

export default function MenuScreen() {
  const { products } = useProducts();
  const navigate = useNavigate();
  const revealRef = useGsapScrollReveal<HTMLDivElement>();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<number, number>>({});

  const filteredProducts = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
        const q = searchQuery.toLowerCase();
        const matchesSearch =
          product.name.toLowerCase().includes(q) || product.description.toLowerCase().includes(q);
        return matchesCategory && matchesSearch;
      }),
    [activeCategory, searchQuery]
  );

  const updateQuantity = (id: number, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] || 0) + delta)
    }));
  };

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <TopNav title="Menu" />

      <main ref={revealRef} className="mx-auto max-w-7xl px-4 pb-32 pt-24 md:px-8 md:pt-28">
        <section data-reveal className="mx-auto max-w-3xl">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-5 flex items-center text-secondary/40">
              <span className="material-symbols-outlined text-xl">search</span>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cakes, breads, cookies, or pastries"
              className="w-full rounded-full border border-secondary/10 bg-white/85 py-4 pl-14 pr-5 text-sm shadow-sm outline-none backdrop-blur-xl transition focus:border-primary/20 focus:shadow-lg md:text-base"
            />
          </div>
        </section>

        <section data-reveal className="mt-6 overflow-x-auto no-scrollbar">
          <div className="flex min-w-max gap-3 pb-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-3 text-[11px] font-black uppercase tracking-[0.22em] transition ${
                    isActive
                      ? 'bg-primary text-white shadow-lg'
                      : 'border border-secondary/10 bg-white text-primary hover:border-secondary/30'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        <AnimatePresence mode="wait">
          <motion.section
            key={`${activeCategory}-${searchQuery}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
          >
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => {
                const qty = quantities[product.id] || 0;

                return (
                  <motion.article
                    key={product.id}
                    data-reveal
                    whileHover={{ y: -6 }}
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-[2.5rem] border border-secondary/10 bg-white/70 shadow-lg backdrop-blur-md transition-all hover:shadow-2xl"
                  >
                    <div className="aspect-[4/3] w-full flex-shrink-0 overflow-hidden relative flex min-h-[250px] items-center justify-center bg-[linear-gradient(135deg,#f7ecde_0%,#ead6bc_100%)]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between gap-3 p-4 md:p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-secondary/60">
                            {product.category}
                          </p>
                          <h3 className="mt-1 font-headline text-2xl font-black tracking-tight text-primary">
                            {product.name}
                          </h3>
                        </div>
                        <span className="rounded-full bg-[#fff4e7] px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-secondary">
                          {product.tag}
                        </span>
                      </div>

                      <p className="min-h-[48px] text-sm leading-7 text-on-surface-variant line-clamp-2">{product.description}</p>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-secondary/40">
                            Price
                          </span>
                          <span className="text-lg font-black text-primary">
                            {formatInr(product.price)}
                          </span>
                        </div>

                        <div className="rounded-full bg-surface-container-low px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-primary">
                          View item
                        </div>
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-3">
                        {qty > 0 ? (
                          <div className="flex items-center gap-2 rounded-full border border-secondary/10 bg-surface-container-low px-2 py-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateQuantity(product.id, -1);
                              }}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-white"
                              aria-label="Decrease quantity"
                            >
                              <span className="material-symbols-outlined text-lg">remove</span>
                            </button>
                            <span className="w-5 text-center text-sm font-black text-primary">{qty}</span>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                updateQuantity(product.id, 1);
                              }}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-primary hover:bg-white"
                              aria-label="Increase quantity"
                            >
                              <span className="material-symbols-outlined text-lg">add</span>
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/product/${product.id}`);
                            }}
                            className="rounded-full border border-secondary/10 bg-surface-container-low px-4 py-3 text-[10px] font-black uppercase tracking-[0.18em] text-primary"
                          >
                            View details
                          </button>
                        )}

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (qty > 0) {
                              navigate('/cart');
                              return;
                            }
                            updateQuantity(product.id, 1);
                          }}
                          className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-white shadow-lg transition hover:scale-[1.02]"
                        >
                          <span
                            className="material-symbols-outlined text-base"
                            style={{ fontVariationSettings: qty > 0 ? "'FILL' 1" : "'FILL' 0" }}
                          >
                            {qty > 0 ? 'shopping_bag' : 'add_shopping_cart'}
                          </span>
                          {qty > 0 ? 'Buy now' : 'Add to cart'}
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })
            ) : (
              <div className="col-span-full rounded-[2rem] border border-dashed border-secondary/20 bg-white/70 px-6 py-16 text-center">
                <span className="material-symbols-outlined text-5xl text-secondary/30">search_off</span>
                <p className="mt-4 text-base font-semibold text-primary">No items match this search yet.</p>
                <button
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="mt-4 text-sm font-black uppercase tracking-[0.18em] text-secondary underline underline-offset-4"
                >
                  Clear filters
                </button>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </main>

      <BottomNav />
    </div>
  );
}
