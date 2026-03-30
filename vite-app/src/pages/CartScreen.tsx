import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { formatInr } from '../lib/format';
import useGsapScrollReveal from '../hooks/useGsapScrollReveal';

const initialCartItems = [
  { emoji: '🎂', title: 'Nanz Butter Cake', sub: '500 g - Serves 4 to 6', price: 550, qty: 1 },
  { emoji: '🍪', title: 'Choco Sea Salt Cookies', sub: 'Pack of 6', price: 180, qty: 1 },
  { emoji: '🥐', title: 'French Croissant', sub: 'Box of 4', price: 360, qty: 1 }
];

export default function CartScreen() {
  const navigate = useNavigate();
  const revealRef = useGsapScrollReveal<HTMLDivElement>();
  const [items, setItems] = useState(initialCartItems);
  const [notification, setNotification] = useState('');

  const showNotification = useCallback((msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  }, []);

  const removeItem = (title: string) => {
    setItems((prev) => prev.filter((item) => item.title !== title));
    showNotification(`${title} removed from cart`);
  };

  const updateQuantity = (title: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.title === title) {
          const newQty = item.qty + delta;
          if (newQty <= 0) {
            showNotification(`${item.title} removed from cart`);
          } else if (delta > 0) {
            showNotification(`Added another ${item.title}`);
          }
          return { ...item, qty: newQty };
        }
        return item;
      }).filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      showNotification('Your cart is empty');
      return;
    }
    showNotification('Order placed successfully! Redirecting...');
    setTimeout(() => navigate('/orders'), 2000);
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const delivery = subtotal > 0 ? 60 : 0;
  const discount = subtotal > 0 ? 90 : 0;
  const total = subtotal > 0 ? subtotal + delivery - discount : 0;

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <TopNav title="Cart" showBack showShop={false} />

      <main ref={revealRef} className="mx-auto max-w-7xl px-4 pb-32 pt-24 md:px-8 md:pt-28">
        <div className="grid gap-8 xl:grid-cols-[1.3fr_0.7fr] xl:items-start">
          <section className="space-y-6">
            <div data-reveal className="space-y-3">
              <h2 className="font-headline text-4xl font-black tracking-tight text-primary md:text-5xl">
                Cart review
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-on-surface-variant md:text-base">
                The cart is now organized like a clean order table so item details, quantity, prices, and totals stay aligned and easy to verify.
              </p>
            </div>

            <section
              data-reveal
              className="overflow-hidden rounded-[2rem] border border-secondary/10 bg-white shadow-[0_18px_48px_rgba(61,43,31,0.08)]"
            >
              <div className="hidden grid-cols-[minmax(0,1.6fr)_160px_140px_140px] gap-4 border-b border-secondary/10 bg-surface-container-low px-6 py-4 text-[11px] font-black uppercase tracking-[0.2em] text-secondary/60 md:grid">
                <div>Item</div>
                <div className="text-center">Quantity</div>
                <div className="text-right">Unit price</div>
                <div className="text-right">Total</div>
              </div>

              <div className="divide-y divide-secondary/10">
                <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center p-12 text-center"
                  >
                    <span className="material-symbols-outlined mb-2 text-5xl text-secondary/30">add_shopping_cart</span>
                    <p className="text-sm font-black uppercase tracking-[0.18em] text-secondary/60">Cart is empty</p>
                    <p className="mt-2 text-sm text-on-surface-variant">Explore the menu to find fresh bakes.</p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.article
                      key={item.title}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      data-reveal
                      whileHover={{ backgroundColor: 'rgba(255,250,243,0.8)' }}
                      className="px-5 py-5 md:px-6 overflow-hidden group relative"
                    >
                      <div className="grid gap-5 md:grid-cols-[minmax(0,1.6fr)_160px_140px_140px] md:items-center">
                        <div className="flex items-center gap-4">
                        <div className="flex h-18 w-18 min-h-[72px] min-w-[72px] items-center justify-center rounded-full bg-surface-container-low text-4xl shadow-sm">
                          {item.emoji}
                        </div>
                        <div className="min-w-0 pr-8 md:pr-0">
                          <p className="text-[10px] font-black uppercase tracking-[0.18em] text-secondary/60">
                            Fresh today
                          </p>
                          <h3 className="mt-1 font-headline text-2xl font-black tracking-tight text-primary">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-on-surface-variant">{item.sub}</p>
                          <button 
                            onClick={() => removeItem(item.title)}
                            className="absolute right-4 top-4 md:hidden text-error/80 hover:text-error hover:bg-error/10 p-2 rounded-full transition-colors"
                            aria-label="Remove item"
                          >
                            <span className="material-symbols-outlined text-[20px]">delete</span>
                          </button>
                        </div>
                      </div>

                        <div className="flex items-center justify-between gap-3 md:justify-center">
                          <span className="text-[10px] font-black uppercase tracking-[0.18em] text-secondary/60 md:hidden">
                            Quantity
                          </span>
                          <div className="flex items-center gap-2 rounded-full border border-secondary/10 bg-surface-container-low px-2 py-1 transition-colors hover:border-secondary/20 hover:bg-white focus-within:ring-2 focus-within:ring-primary/20">
                            <button
                              onClick={() => updateQuantity(item.title, -1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface-container-low active:bg-secondary/10"
                              aria-label="Decrease quantity"
                            >
                              <span className="material-symbols-outlined text-lg">remove</span>
                            </button>
                            <span className="w-6 text-center text-sm font-black text-primary transition-all duration-300 transform scale-100">{item.qty}</span>
                            <button
                              onClick={() => updateQuantity(item.title, 1)}
                              className="flex h-8 w-8 items-center justify-center rounded-full text-primary transition-colors hover:bg-surface-container-low active:bg-secondary/10"
                              aria-label="Increase quantity"
                            >
                              <span className="material-symbols-outlined text-lg">add</span>
                            </button>
                          </div>
                        </div>

                      <div className="flex items-center justify-between md:block md:text-right">
                        <span className="text-[10px] font-black uppercase tracking-[0.18em] text-secondary/60 md:hidden">
                          Unit price
                        </span>
                        <p className="text-lg font-black tracking-tight text-primary">{formatInr(item.price)}</p>
                      </div>

                      <div className="flex items-center justify-between md:block md:text-right relative group-hover:pr-10 transition-all duration-300">
                        <span className="text-[10px] font-black uppercase tracking-[0.18em] text-secondary/60 md:hidden">
                          Total
                        </span>
                        <p className="text-xl font-black tracking-tight text-primary">
                          {formatInr(item.price * item.qty)}
                        </p>
                        <button 
                          onClick={() => removeItem(item.title)}
                          className="absolute right-0 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all text-error/80 hover:text-error hover:bg-error/10 p-2 rounded-full hidden md:flex"
                          aria-label="Remove item"
                        >
                          <span className="material-symbols-outlined text-[20px]">delete</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                )))}
                </AnimatePresence>
              </div>
            </section>
          </section>

          <motion.aside
            data-reveal
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:sticky xl:top-28"
          >
            <div className="rounded-[2rem] bg-primary p-6 text-white shadow-[0_24px_60px_rgba(38,23,12,0.2)] md:p-8">
              <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/60">Order summary</p>
              <h3 className="mt-2 font-headline text-3xl font-black tracking-tight">Payment overview</h3>

              <div className="mt-6 space-y-4 rounded-[1.5rem] bg-white/8 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/75">Subtotal</span>
                  <span className="font-bold">{formatInr(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-white/75">Delivery fee</span>
                  <span className="font-bold">{formatInr(delivery)}</span>
                </div>
                <div className="flex items-center justify-between text-[#ffd28e]">
                  <span className="text-sm">Discount</span>
                  <span className="font-bold">- {formatInr(discount)}</span>
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.18em] text-white/55">Final total</p>
                      <p className="mt-2 text-4xl font-black tracking-tight">{formatInr(total)}</p>
                    </div>
                    <p className="max-w-[10rem] text-right text-xs leading-5 text-white/70">
                      Delivery in about 2 hours for local orders
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                <button
                  onClick={handleCheckout}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-[#f6b85d] px-5 py-4 text-sm font-black uppercase tracking-[0.22em] text-primary transition-transform hover:scale-[1.01] active:scale-95"
                >
                  <span className="absolute inset-0 bg-white/20 opacity-0 transition-opacity group-hover:opacity-100"></span>
                  <span className="material-symbols-outlined text-lg">shopping_bag</span>
                  {items.length > 0 ? 'Proceed to checkout' : 'Cart is empty'}
                </button>
                <p className="text-center text-xs leading-5 text-white/70">
                  Payment supports UPI, cash on delivery, and cards.
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </main>

      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-24 left-1/2 z-50 whitespace-nowrap rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-xl"
          >
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav />
    </div>
  );
}
