import { motion } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function OrdersScreen() {
  return (
    <div className="bg-surface font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed min-h-screen">
      <TopNav title="Your Orders" showBack />
      
      <main className="pt-24 md:pt-32 pb-32 px-4 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
        {/* Navigation & Header Section */}
        <section className="w-full lg:w-80 lg:sticky lg:top-32 space-y-6 md:space-y-10">
          <div>
            <h2 className="font-headline text-3xl md:text-5xl font-black tracking-tighter text-primary">Your Orders</h2>
            <p className="font-label text-[9px] md:text-[10px] uppercase font-black tracking-[0.2em] text-secondary opacity-40 mt-2 md:mt-3 italic">Tracking your collection</p>
          </div>

          <div className="flex lg:flex-col gap-2 md:gap-3 overflow-x-auto no-scrollbar pb-2 lg:pb-0">
            {['All', 'Active', 'Completed'].map((tab, i) => (
              <motion.button 
                key={tab}
                whileHover={{ x: 4, backgroundColor: "rgba(136, 82, 0, 0.05)" }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-3 md:gap-4 px-5 md:px-7 py-3 md:py-4 rounded-2xl font-black tracking-[0.2em] text-[9px] md:text-[10px] uppercase transition-all text-left whitespace-nowrap flex-none shadow-sm ${
                  i === 1 ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'bg-white text-secondary/40 hover:text-primary border border-secondary/5'
                }`}
              >
                <span className="material-symbols-outlined text-lg md:text-xl">
                  {i === 0 ? 'all_inbox' : i === 1 ? 'local_shipping' : 'verified'}
                </span>
                {tab}
              </motion.button>
            ))}
          </div>
        </section>

        {/* Orders Feed */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex-grow w-full space-y-6 md:space-y-8"
        >
          {[
            { id: '#YB-8921', date: 'Just Now', status: 'In Oven', color: 'bg-orange-500 text-white shadow-orange-500/20', items: 'Heritage Sourdough Box', count: '2 items • ETA 24m', price: '£12.50', img: '🥖', active: true },
            { id: '#YB-8845', date: 'March 14, 2026', status: 'Delivered', color: 'bg-green-500/10 text-green-600', items: 'Butter Cake, Choco Cookies', count: '3 items', price: '£28.00', img: '🎂' },
            { id: '#YB-8802', date: 'March 12, 2026', status: 'Pending', color: 'bg-primary/5 text-primary border border-primary/10', items: 'Pastry Box (Assorted)', count: '6 items • Confirming', price: '£18.50', img: '🥐' }
          ].map((order) => (
            <motion.article 
              key={order.id} 
              variants={itemVariants}
              className="relative group"
            >
              <div className="flex justify-between items-center mb-3 px-1">
                <div className="flex items-center gap-3">
                  <p className="font-label text-[9px] font-black uppercase tracking-widest text-secondary/30">{order.id}</p>
                  <p className="text-[10px] font-black text-primary/40 uppercase tracking-widest">{order.date}</p>
                </div>
                <span className={`px-4 py-1.5 rounded-lg text-[8px] font-black uppercase tracking-widest shadow-sm ${order.color}`}>
                  {order.status}
                </span>
              </div>
              
              <div className={`bg-white p-4 md:p-8 rounded-[32px] md:rounded-[48px] transition-all group-hover:shadow-xl border border-secondary/5 flex gap-4 md:gap-8 items-center overflow-hidden ${order.active ? 'ring-2 ring-caramel-crust/20 bg-caramel-crust/[0.02]' : ''}`}>
                <div className="w-16 h-16 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-2xl md:rounded-[32px] bg-surface-container-low flex flex-shrink-0 items-center justify-center text-3xl md:text-5xl lg:text-6xl shadow-inner border border-secondary/5 group-hover:rotate-2 transition-transform">
                  {order.img}
                </div>
                
                <div className="flex-grow min-w-0">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-4 mb-3 md:mb-5">
                    <h3 className="font-headline text-lg md:text-2xl lg:text-3xl font-black text-primary leading-tight tracking-tight truncate">{order.items}</h3>
                    <p className="font-headline font-black text-xl md:text-3xl text-primary tracking-tighter">{order.price}</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-3 md:pt-5 border-t border-secondary/5">
                    <p className="text-[9px] md:text-[10px] text-secondary font-black uppercase tracking-[0.2em] opacity-40">{order.count}</p>
                    <div className="flex gap-2 md:gap-3">
                      <motion.button 
                        whileTap={{ scale: 0.9 }} 
                        className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-xl md:rounded-2xl bg-white border border-secondary/10 text-secondary/40 hover:text-primary transition-all shadow-sm"
                      >
                        <span className="material-symbols-outlined text-lg md:text-xl">description</span>
                      </motion.button>
                      {order.active ? (
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-5 md:px-8 py-2 md:py-3.5 bg-caramel-crust text-white text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] rounded-xl md:rounded-2xl shadow-lg flex items-center gap-2"
                        >
                          Track <span className="material-symbols-outlined text-sm md:text-base">near_me</span>
                        </motion.button>
                      ) : (
                        <motion.button 
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }} 
                          className="px-5 md:px-8 py-2 md:py-3.5 bg-primary text-white text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] rounded-xl md:rounded-2xl shadow-lg"
                        >
                          Reorder
                        </motion.button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}

          {/* Support Section */}
          <section className="mt-12 bg-caramel-crust/5 border border-caramel-crust/10 p-8 md:p-12 rounded-[40px] flex flex-col items-center text-center">
            <div className="w-14 h-14 bg-caramel-crust rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-caramel-crust/20">
              <span className="material-symbols-outlined text-2xl">chat_bubble</span>
            </div>
            <h3 className="font-headline text-2xl md:text-3xl font-black text-primary mb-3 tracking-tight">Need help?</h3>
            <p className="text-[9px] md:text-[10px] text-secondary/60 font-black uppercase tracking-[0.1em] max-w-sm mb-8 leading-relaxed">Our master bakers are ready to help with your order or any special requests.</p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-white text-caramel-crust rounded-2xl font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em] shadow-lg border border-caramel-crust/10"
            >
              Contact Bakery
            </motion.button>
          </section>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
