import { motion } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';

export default function ProfileScreen() {

  return (
    <div className="bg-background font-body text-on-surface antialiased selection:bg-secondary-fixed min-h-screen">
      <TopNav title="Your Profile" showBack showShop />

      <main className="pt-20 md:pt-24 pb-28 md:pb-40 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-16 items-start">
          
          {/* Profile Sidebar */}
          <div className="lg:col-span-4 space-y-8 md:space-y-12">
            <section className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="relative mb-6 md:mb-8 group">
                <motion.div 
                  whileHover={{ scale: 1.05, rotate: -2 }}
                  className="w-28 h-28 md:w-40 md:h-40 lg:w-48 lg:h-48 rounded-3xl md:rounded-[56px] bg-surface-container-highest flex items-center justify-center shadow-2xl overflow-hidden border-4 border-white relative"
                >
                  <img alt="Chef Neha Sinha" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPyb5WdLcGX40U1LSWSAe-nhxOqix46peuc8Nr_PB5dErA-udkqLWApefoN1SZW4l9cPUNyBJDbhUs4MCkZb1vxoFVvj9BbsFBWORLGdqqBtV8mOsqeMwG2uT392cXRxJYl8n7aY5-o5HyvReFk3LJc3oZFoYDcKJN3o8TepLFfInzWbmEpnYiMUeUI0sYhtyuKuK441FxXv1KqqqeMjtZQmh24r8tIbyLm-KkSL-RSHyBvf1HfLF4Y_-JRSRBLFk4-rAHxrDlVHo"/>
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-3xl md:text-4xl">photo_camera</span>
                  </div>
                </motion.div>
                <div className="absolute -bottom-2 -right-2 bg-caramel-crust w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center text-white shadow-xl border-4 border-background group-hover:scale-110 transition-transform cursor-pointer">
                  <span className="material-symbols-outlined text-lg md:text-xl">edit</span>
                </div>
              </div>
              <div>
                <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-black tracking-tighter text-primary">Chef Neha Sinha</h2>
                <p className="font-label text-[9px] md:text-[10px] uppercase font-black tracking-[0.3em] text-secondary opacity-40 mt-2 md:mt-3 italic">Heritage Connoisseur • Est. 2024</p>
              </div>
            </section>

            {/* Stats Bento Grid */}
            <section className="grid grid-cols-2 gap-3 md:gap-4">
              <motion.div whileHover={{ y: -5 }} className="bg-white p-5 md:p-8 border border-secondary/5 rounded-2xl md:rounded-[32px] shadow-sm flex flex-col justify-between aspect-square">
                <span className="material-symbols-outlined text-2xl md:text-3xl text-caramel-crust/40">auto_awesome</span>
                <div>
                  <span className="block text-3xl md:text-4xl font-black text-primary tracking-tighter">42</span>
                  <span className="block text-[9px] md:text-[10px] uppercase tracking-widest text-secondary font-black opacity-40 mt-1">Orders</span>
                </div>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-primary p-5 md:p-8 rounded-2xl md:rounded-[32px] shadow-2xl flex flex-col justify-between aspect-square">
                <span className="material-symbols-outlined text-2xl md:text-3xl text-white/20">payments</span>
                <div>
                  <span className="block text-3xl md:text-4xl font-black text-white tracking-tighter">£840</span>
                  <span className="block text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 font-black mt-1">Invested</span>
                </div>
              </motion.div>
              <motion.div whileHover={{ y: -5 }} className="bg-secondary/5 p-5 md:p-8 rounded-2xl md:rounded-[32px] flex flex-col justify-between col-span-2">
                <div className="flex justify-between items-start">
                  <span className="material-symbols-outlined text-2xl md:text-3xl text-secondary/40">loyalty</span>
                  <span className="bg-secondary text-white px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[7px] md:text-[8px] font-black uppercase tracking-widest">Premium</span>
                </div>
                <div className="mt-3 md:mt-4">
                  <span className="block text-xl md:text-2xl font-black text-primary tracking-tight">Heritage Member</span>
                  <span className="block text-[9px] md:text-[10px] uppercase tracking-widest text-secondary font-black opacity-40 mt-1">Since March 12, 2024</span>
                </div>
              </motion.div>
            </section>
          </div>

          {/* Account Settings */}
          <div className="lg:col-span-8 space-y-10 md:space-y-16">
            <nav className="space-y-3 md:space-y-4">
              <h3 className="font-label text-[9px] md:text-[10px] uppercase tracking-[0.4em] text-secondary font-black mb-4 md:mb-8 border-b border-secondary/5 pb-3 md:pb-4">Account Console</h3>
              
              <div className="grid md:grid-cols-2 gap-3 md:gap-4">
                {[
                  { icon: 'person', label: 'Identity & Profile', sub: 'Manage personal settings' },
                  { icon: 'location_on', label: 'Addresses', sub: 'Delivery locations' },
                  { icon: 'credit_card', label: 'Payment', sub: 'Secure transactions' },
                  { icon: 'notifications', label: 'Notifications', sub: 'Alert preferences' },
                  { icon: 'local_library', label: 'Baking Courses', sub: 'Learn & explore', badge: 'NEW' },
                  { icon: 'redeem', label: 'Rewards', sub: 'Gifts and promos' }
                ].map((item) => (
                  <motion.a 
                    key={item.label}
                    whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.8)" }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-4 md:gap-6 p-4 md:p-6 lg:p-8 bg-white/40 border border-secondary/5 rounded-2xl md:rounded-[32px] transition-all group"
                    href="#"
                  >
                    <div className="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-secondary/5 flex items-center justify-center text-secondary group-hover:bg-caramel-crust group-hover:text-white transition-colors flex-shrink-0">
                      <span className="material-symbols-outlined text-xl md:text-2xl">{item.icon}</span>
                    </div>
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 md:gap-3">
                        <span className="font-headline text-sm md:text-lg lg:text-xl font-bold text-primary group-hover:text-caramel-crust transition-colors truncate">{item.label}</span>
                        {item.badge && <span className="bg-secondary text-white text-[6px] md:text-[7px] px-1.5 md:px-2 py-0.5 rounded-full font-black tracking-widest flex-shrink-0">{item.badge}</span>}
                      </div>
                      <span className="text-[9px] md:text-[10px] uppercase font-black text-secondary/40 tracking-widest mt-0.5 md:mt-1 block truncate">{item.sub}</span>
                    </div>
                    <span className="material-symbols-outlined text-secondary/20 group-hover:translate-x-1 transition-transform flex-shrink-0 text-lg md:text-xl">chevron_right</span>
                  </motion.a>
                ))}
              </div>
            </nav>

            {/* Workshop Card */}
            <motion.div 
              whileHover={{ y: -4 }}
              className="bg-primary relative p-6 md:p-12 overflow-hidden shadow-2xl rounded-3xl md:rounded-[56px] group"
            >
              <div className="relative z-10 lg:max-w-[50%] space-y-4 md:space-y-6">
                <div className="bg-caramel-crust inline-block px-3 md:px-4 py-1 rounded-full">
                   <span className="text-[7px] md:text-[8px] font-black uppercase tracking-[0.2em] text-white">Exclusive Weekend</span>
                </div>
                <h4 className="font-headline text-2xl md:text-4xl lg:text-5xl font-black leading-none text-white tracking-tighter">Master the Heritage Sourdough</h4>
                <p className="text-white/60 font-body text-xs md:text-sm leading-relaxed">Join Chef Neha's exclusive weekend workshop. Learn the secrets of the ancient grain.</p>
                <button className="bg-white text-primary px-6 md:px-10 py-3 md:py-5 rounded-xl md:rounded-2xl font-black text-[9px] md:text-[10px] uppercase tracking-[0.3em] active:scale-95 transition-transform shadow-xl">Secure Your Spot</button>
              </div>
              <motion.img 
                animate={{ rotate: [12, 15, 12] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                alt="Sourdough" 
                className="absolute -right-8 md:-right-16 -bottom-8 md:-bottom-16 w-40 md:w-80 h-40 md:h-80 object-contain opacity-30 md:opacity-40 select-none pointer-events-none" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMYEMV0UEZsPN2Xw8ZrVt6uaZmspp5r5qkRtaQ2b1JbMXXqFUOPz2q89Yd7sq7rSCrEnPczmjv8tSpmg4o5_IIBMafz8Z5dLBwznT0AbOiZjiG-zkJ0M8w5b7t-abV83-91W-BAq63GELLi58C4WF5wtTU-Evlc00k5hWDIgRUy6DxLBNAoPJwKrkgL9BUEWGTgdq9-FinQLF70Y9B-8rARHpaiNy4OXzC_5u4wpTjVna9teIIqAvI31T1x38YDyrJi5L2yRp-xI8"
              />
            </motion.div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 md:gap-4 text-error/40 hover:text-error transition-colors px-4 py-4 md:py-8 group"
            >
              <span className="material-symbols-outlined text-xl md:text-2xl">logout</span>
              <span className="font-black uppercase tracking-[0.4em] text-[9px] md:text-[10px]">Terminate Session</span>
            </motion.button>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
