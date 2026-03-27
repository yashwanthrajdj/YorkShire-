import { motion } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { useNavigate } from 'react-router-dom';

export default function CartScreen() {
  const navigate = useNavigate();

  return (
    <div className="bg-background text-on-surface font-body selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen">
      <TopNav title="Your Selection" showBack showShop={false} />
      
      <main className="pt-24 md:pt-28 px-4 md:px-8 pb-36 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-8 md:space-y-10">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-primary">Artisan Bag</h2>
              <p className="font-label text-[10px] uppercase font-black tracking-[0.2em] text-secondary opacity-40 mt-2 italic">3 Handcrafted items awaiting dispatch</p>
            </div>

            <div className="space-y-5 md:space-y-8">
              {[
                { emoji: '🥐', title: 'Heritage Sourdough', sub: '800g Loaf • Hearth Baked', price: '£6.50' },
                { emoji: '🎂', title: 'Victoria Sponge', sub: 'Whole Round • Double Cream', price: '£24.00' },
                { emoji: '🍪', title: 'Malt Chocolate Cookies', sub: 'Pack of 6 • Sea Salt', price: '£9.00' }
              ].map((item, idx) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 md:gap-6 group bg-white/40 p-3 md:p-4 rounded-3xl border border-secondary/5 hover:border-secondary/10 hover:bg-white transition-all shadow-sm hover:shadow-md"
                >
                  <div className="w-20 h-20 md:w-28 md:h-28 bg-surface-container-low rounded-2xl flex-shrink-0 flex items-center justify-center text-3xl md:text-4xl shadow-inner border border-secondary/5 group-hover:rotate-2 transition-transform">
                    {item.emoji}
                  </div>
                  <div className="flex-grow min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <h3 className="font-headline text-base md:text-xl lg:text-2xl font-black text-primary leading-tight tracking-tight truncate">{item.title}</h3>
                        <p className="font-label text-[8px] md:text-[9px] text-secondary font-black uppercase tracking-widest mt-1 opacity-50">{item.sub}</p>
                      </div>
                      <p className="font-headline text-base md:text-xl lg:text-2xl font-black text-primary tracking-tighter flex-shrink-0">{item.price}</p>
                    </div>
                    <div className="mt-3 md:mt-5 flex justify-between items-center">
                      <div className="flex items-center bg-white rounded-xl p-1 gap-3 md:gap-4 shadow-sm border border-secondary/10">
                        <motion.button whileTap={{ scale: 0.8 }} className="w-8 h-8 flex items-center justify-center hover:bg-secondary/5 rounded-lg transition-colors font-bold text-secondary">
                          <span className="material-symbols-outlined text-base">remove</span>
                        </motion.button>
                        <span className="font-body font-black text-sm md:text-base w-4 text-center">1</span>
                        <motion.button whileTap={{ scale: 0.8 }} className="w-8 h-8 flex items-center justify-center hover:bg-secondary/5 rounded-lg transition-colors font-bold text-secondary">
                          <span className="material-symbols-outlined text-base">add</span>
                        </motion.button>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.1, color: "var(--color-error)" }}
                        whileTap={{ scale: 0.9 }}
                        className="w-10 h-10 flex items-center justify-center text-secondary/30 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <span className="material-symbols-outlined text-xl">delete_outline</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="bg-caramel-crust/5 p-5 md:p-8 rounded-3xl border border-caramel-crust/10 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center gap-4 flex-1 w-full">
                <span className="material-symbols-outlined text-2xl text-caramel-crust">sell</span>
                <input 
                  className="flex-grow bg-transparent border-none border-b-2 border-caramel-crust/10 focus:ring-0 focus:border-caramel-crust font-black text-[10px] md:text-xs tracking-[0.2em] uppercase py-2 placeholder:text-caramel-crust/30 outline-none" 
                  placeholder="PROMO CODE" 
                  type="text" 
                />
              </div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto font-black text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-white bg-caramel-crust px-8 py-3 rounded-xl shadow-lg"
              >
                Apply
              </motion.button>
            </div>
          </div>

          {/* Order Summary */}
          <motion.section 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-28 bg-primary text-white p-8 md:p-10 rounded-[32px] md:rounded-[40px] shadow-2xl space-y-8"
          >
            <h4 className="font-headline text-2xl md:text-3xl font-black tracking-tight">Order Value</h4>
            <div className="space-y-4 md:space-y-5 font-body">
              <div className="flex justify-between items-center">
                <span className="text-[10px] md:text-xs font-black uppercase tracking-widest opacity-40">Subtotal</span>
                <span className="font-bold text-lg md:text-xl">£39.50</span>
              </div>
              <div className="flex justify-between items-center text-caramel-crust">
                <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">Reward (15%)</span>
                <span className="font-bold text-lg md:text-xl">-£5.92</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] md:text-xs font-black uppercase tracking-widest opacity-40">Courier</span>
                <span className="font-bold text-lg md:text-xl">£3.50</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                <div>
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] opacity-40 block mb-1">Total</span>
                  <span className="font-headline text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter">£37.08</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <motion.button 
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/orders')}
                className="w-full bg-caramel-crust text-white py-5 md:py-6 rounded-2xl md:rounded-3xl font-black text-[10px] uppercase tracking-[0.4em] shadow-xl flex items-center justify-center gap-3 group"
              >
                Checkout Now
                <span className="material-symbols-outlined text-xl group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </motion.button>
              <p className="text-center text-[8px] font-black uppercase tracking-widest opacity-20">Encrypted • Secure Checkout</p>
            </div>
          </motion.section>
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
