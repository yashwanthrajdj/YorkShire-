import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';

export default function ProductDetailScreen() {
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('500g Classic');
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const sizes = [
    { label: '250g Petit', price: '£8.50' },
    { label: '500g Classic', price: '£14.50' },
    { label: '1kg Grand', price: '£26.00' }
  ];

  const currentPrice = sizes.find(s => s.label === selectedSize)?.price || '£14.50';

  return (
    <div className="bg-[#fcf8f2] text-[#1c1917] font-body selection:bg-caramel-crust selection:text-white min-h-screen relative overflow-x-hidden">
      
      {/* ── HIGH-END PERSISTENT HEADER (GLASSMORPHISM) ── */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 right-0 z-[60] px-6 py-4 md:px-12 md:py-6 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center w-full">
          <motion.button 
            whileHover={{ scale: 1.1, x: -4 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate(-1)}
            className="pointer-events-auto w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-2xl bg-white/80 backdrop-blur-3xl border border-white/40 shadow-[0_8px_32px_rgba(38,23,12,0.1)] text-primary transition-all"
          >
            <span className="material-symbols-outlined text-xl md:text-2xl">arrow_back_ios_new</span>
          </motion.button>
          
          <div className="flex items-center gap-3">
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsFavorite(!isFavorite)}
              className={`pointer-events-auto w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-2xl border border-white/40 shadow-[0_8px_32px_rgba(38,23,12,0.1)] transition-all ${
                isFavorite ? 'bg-red-50 text-red-500' : 'bg-white/80 backdrop-blur-3xl text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-xl md:text-2xl" style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "" }}>
                favorite
              </span>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* ── ARTISTIC IMAGE CANVAS SECTION ── */}
      <section className="relative w-full h-[65vh] md:h-[75vh] lg:h-[80vh] overflow-hidden bg-[#e7d9c6]">
        {/* Background Decorative Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03]">
          <h1 className="text-[20vw] font-black uppercase tracking-tighter leading-none italic">
            Artisan
          </h1>
        </div>

        <motion.div 
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: "circOut" }}
          className="w-full h-full relative"
        >
          <img 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-XIR9Z6acPiAE0TDblw-JU7cuQ4rRs6Qyql8fx92eZ7gMXZeOOLEmwwfbd0BXqkYqkIGKTDSkfE9VqEJe5uWQsR0d3Lh7A44T7pKIKvd_fQIlSLTKnB5XlDH8DdNd6_zZWfssAGxD_F22159MlGSKJdPlz50CNHMBduCnIUtJQMR8XsoxZjj_N1bkzT_pEVNZdqCgsw5XnLE4MsCDDIC4JEcGSi6Wso6XOMJYBdmE0WSfYEm0CJrWFwMud4nAU20eXkZh1ahsTKI"
            alt="Product image"
          />
          {/* Subtle vignette for premium focus */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#fcf8f2] via-transparent to-black/10" />
        </motion.div>

        {/* Floating Product Badge */}
        <motion.div 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
          className="absolute bottom-12 right-6 md:right-12 z-10"
        >
          <div className="bg-white/80 backdrop-blur-2xl px-6 py-3 rounded-2xl border border-white/40 shadow-2xl flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-caramel-crust flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-lg">workspace_premium</span>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-secondary/40 leading-none mb-1">Authentic</p>
              <p className="text-xs font-black uppercase tracking-widest text-[#1c1917] leading-none">Yorkshire Recipe</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── PRODUCT CORE DETAILS ── */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 -mt-24 md:-mt-32 relative z-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Detailed Info (Left) */}
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-12"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="bg-primary/5 text-primary px-4 py-1.5 rounded-full border border-primary/10 text-[10px] font-black uppercase tracking-[0.3em]">
                  Bestseller
                </span>
                <div className="flex items-center gap-1.5 text-caramel-crust">
                  {[1,2,3,4,5].map(i => (
                    <span key={i} className="material-symbols-outlined text-base" style={{ fontVariationSettings: i <= 4 ? "'FILL' 1" : "" }}>star</span>
                  ))}
                  <span className="text-sm font-black ml-2 text-primary tracking-tighter">4.9 / 5.0</span>
                </div>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-headline font-black text-primary tracking-[ -0.05em] leading-[0.85] text-pretty">
                Nanz <br className="hidden md:block"/> Butter Cake
              </h1>
              
              <p className="text-xl md:text-2xl text-secondary/70 font-medium leading-relaxed max-w-2xl font-body italic border-l-4 border-caramel-crust/20 pl-6">
                "A dense yet meltingly soft crumb, whipped to perfection with organic churned butter and the warmth of Yorkshire history."
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { icon: 'spa', label: 'Eggless' },
                { icon: 'eco', label: '100% Organic' },
                { icon: 'nutrition', label: 'No Preserv.' },
                { icon: 'local_shipping', label: 'Express' }
              ].map((spec) => (
                <div key={spec.label} className="bg-white p-6 rounded-3xl border border-secondary/5 shadow-sm flex flex-col items-center text-center gap-3 hover:shadow-xl transition-shadow cursor-default group">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary group-hover:bg-caramel-crust group-hover:text-white transition-all">
                    <span className="material-symbols-outlined text-xl">{spec.icon}</span>
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100 transition-opacity">{spec.label}</span>
                </div>
              ))}
            </div>

            <section className="space-y-6 bg-white/40 backdrop-blur-md p-8 md:p-12 rounded-[40px] border border-white/40">
              <h3 className="text-xs font-black uppercase tracking-[0.5em] text-secondary opacity-30 flex items-center gap-4">
                The Heritage Story <div className="h-[1px] flex-1 bg-secondary/10" />
              </h3>
              <div className="space-y-4">
                <p className="text-lg md:text-xl text-primary/80 leading-relaxed font-body">
                  Completely eggless and free from synthetic enhancers, our Nanz Butter Cake is the purest form of tea-time indulgence. Every slice is a testament to slow-baking mastery, using only three core secret ingredients passed down through four generations of Yorkshire bakers.
                </p>
              </div>
            </section>
          </motion.div>

          {/* Action Hub (Right Sidebar) */}
          <motion.aside 
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.3 }}
            className="lg:col-span-5 lg:sticky lg:top-36 space-y-8"
          >
            <div className="bg-white p-8 md:p-10 rounded-[48px] shadow-[0_32px_80px_rgba(38,23,12,0.08)] border border-secondary/5 space-y-10">
              
              {/* Sizing Ceremony */}
              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary/30 text-center">Select Your Experience</h4>
                <div className="grid grid-cols-1 gap-3">
                  {sizes.map((size) => (
                    <motion.button
                      key={size.label}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedSize(size.label)}
                      className={`flex justify-between items-center px-8 py-5 rounded-2xl transition-all border-2 ${
                        selectedSize === size.label 
                        ? 'bg-primary text-white border-primary shadow-2xl scale-[1.02] z-10' 
                        : 'bg-white text-primary border-secondary/5 hover:border-caramel-crust/30'
                      }`}
                    >
                      <div className="flex flex-col items-start">
                        <span className="text-[11px] font-black uppercase tracking-widest">{size.label}</span>
                        <span className={`text-[9px] mt-1 font-bold ${selectedSize === size.label ? 'text-white/60' : 'text-secondary/40'}`}>Hand-baked daily</span>
                      </div>
                      <span className="text-xl font-black tracking-tighter">{size.price}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Quantity Orchestrator */}
              <div className="flex flex-col items-center gap-6 pt-4 border-t border-secondary/5">
                <div className="flex items-center gap-8">
                  <motion.button 
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-secondary/5 text-primary hover:bg-caramel-crust hover:text-white transition-all shadow-sm"
                  >
                    <span className="material-symbols-outlined text-2xl">remove</span>
                  </motion.button>
                  <AnimatePresence mode="wait">
                    <motion.span 
                      key={quantity}
                      initial={{ y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -10, opacity: 0 }}
                      className="text-4xl font-black tracking-tighter"
                    >
                      {quantity}
                    </motion.span>
                  </AnimatePresence>
                  <motion.button 
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-14 h-14 flex items-center justify-center rounded-2xl bg-secondary/5 text-primary hover:bg-caramel-crust hover:text-white transition-all shadow-sm"
                  >
                    <span className="material-symbols-outlined text-2xl">add</span>
                  </motion.button>
                </div>
                
                <div className="text-center">
                  <p className="text-[9px] font-black uppercase tracking-[0.5em] text-secondary opacity-30 mb-2">Final Investment</p>
                  <p className="text-5xl font-black text-primary tracking-tighter">
                    £{(parseFloat(currentPrice.slice(1)) * quantity).toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Primary Dispatch Action */}
              <motion.button 
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/cart')}
                className="w-full bg-caramel-crust text-white py-8 rounded-3xl font-black text-xs md:text-sm uppercase tracking-[0.5em] shadow-[0_24px_50px_rgba(136,82,0,0.3)] hover:bg-[#a66500] transition-all flex items-center justify-center gap-6 overflow-hidden relative group"
              >
                <div className="absolute inset-0 bg-white/10 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_bag</span>
                Reserve for Dispatch
              </motion.button>
              
              <p className="text-[8px] font-black uppercase tracking-[0.3em] text-secondary/40 text-center">
                Guaranteed Dispatch within 24 Hours
              </p>
            </div>
          </motion.aside>
        </div>
      </main>

      {/* Footer Buffer */}
      <div className="h-40" />
      
      <BottomNav />
    </div>
  );
}

