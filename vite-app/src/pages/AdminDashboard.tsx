import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-12 bg-background font-body text-on-surface">
      {/* Top Navigation Anchor */}
      <header className="bg-[#3d2b1f] text-[#fdf9f2] p-6 sticky top-0 z-50 shadow-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
              <h1 className="font-headline text-3xl font-black tracking-tighter">Bakehouse HQ</h1>
              <div className="flex items-center gap-2 bg-secondary/20 border border-secondary/30 px-3 py-1 rounded-full shadow-inner">
                <span className="w-2 h-2 bg-secondary rounded-full animate-pulse shadow-[0_0_8px_rgb(136,82,0)]"></span>
                <span className="text-[10px] font-black tracking-[0.2em] uppercase text-secondary-fixed-dim">LIVE SYSTEM</span>
              </div>
            </div>
            <p className="text-on-primary-container/60 text-xs font-black uppercase tracking-widest mt-1">Operational Command • Chef Neha</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col text-right">
              <span className="text-[10px] font-black uppercase tracking-widest opacity-50">System Load</span>
              <span className="text-xs font-bold text-secondary">Optimal (14ms)</span>
            </div>
            <motion.button 
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }} 
              className="material-symbols-outlined p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all relative group"
            >
              notifications
              <span className="absolute top-2 right-2 w-3 h-3 bg-error rounded-full border-2 border-[#3d2b1f] shadow-sm"></span>
            </motion.button>
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-12 h-12 rounded-2xl ring-2 ring-secondary/20 ring-offset-4 ring-offset-[#3d2b1f] overflow-hidden cursor-pointer shadow-2xl transition-all" 
              onClick={() => navigate('/home')}
            >
              <img alt="Chef Neha" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_uPG6daYWTDwEEauSHnJrAeUs46LXN52th4VlQee0txqEm-0bFqthdIMNiumUuLaw9NnuIzi98hdU2XH_Kg1lu6Jwgih53yrzEZ43ASZVR7_ZV8coWnAV9oNNIGXpCmZG-Lyu-Er5WsOEXFd5aMOV-UEw5QGcI_pCtew1ulZzBhcn63Z-vFP0xf2Qb4lTqBk3ugX_Ku-09dCrNQqXiKky_EWOS6gpR-BhTCuLJoQ3A5hof5S0r6JdCIjAiXh36FzQsa_dTAfe_gY"/>
            </motion.div>
          </div>
        </div>
      </header>
 
      <main className="max-w-7xl mx-auto px-6 mt-12 space-y-12">
        {/* KPI Grid with Glassmorphism */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { label: 'Active Orders', val: '42', change: '+12%', icon: 'shopping_bag', color: 'text-blue-500' },
            { label: "Gross Revenue", val: '£1,240', change: '+8.4%', icon: 'payments', color: 'text-green-500' },
            { label: 'Loyal Patrons', val: '1.2k', change: '+4%', icon: 'group', color: 'text-purple-500' },
            { label: 'Customer CSAT', val: '4.9', change: '+0.2', icon: 'star', highlight: true, color: 'text-yellow-500' }
          ].map((item) => (
            <motion.div 
              key={item.label}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`bg-white/80 backdrop-blur-xl border border-secondary/5 p-8 shadow-2xl rounded-[32px] flex flex-col justify-between h-44 group transition-all hover:bg-white ${item.highlight ? 'ring-2 ring-caramel-crust shadow-caramel-crust/10' : ''}`}
            >
              <div className="flex justify-between items-start">
                <div className={`p-3 bg-secondary/5 rounded-2xl group-hover:scale-110 transition-transform ${item.color}`}>
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <span className="text-secondary font-black text-[10px] bg-secondary/5 px-2.5 py-1 rounded-full border border-secondary/10 uppercase tracking-tighter">{item.change} WoW</span>
              </div>
              <div className="space-y-1">
                <h3 className="text-secondary text-[10px] uppercase tracking-[0.2em] font-black opacity-40">{item.label}</h3>
                <p className="text-4xl font-headline font-black text-primary tracking-tighter">{item.val}</p>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Visual Analytics Row */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Detailed Revenue Line Graph */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white/50 backdrop-blur-md p-10 rounded-[40px] shadow-2xl border border-secondary/5 overflow-hidden"
          >
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="font-headline text-3xl font-bold text-primary tracking-tight">Revenue Trajectory</h2>
                <p className="text-secondary text-xs font-bold uppercase tracking-widest mt-1 opacity-60">Past 7 days performance matrix</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-white bg-caramel-crust px-4 py-2 rounded-full shadow-lg">
                <span className="material-symbols-outlined text-xs">trending_up</span> 18% GROWTH
              </div>
            </div>
            <div className="relative h-64 w-full">
              <svg className="w-full h-full drop-shadow-[0_10px_15px_rgba(61,43,31,0.2)]" preserveAspectRatio="none" viewBox="0 0 400 100">
                <defs>
                  <linearGradient id="lineGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                    <stop offset="0%" stopColor="#3d2b1f"></stop>
                    <stop offset="100%" stopColor="#c5a059"></stop>
                  </linearGradient>
                  <linearGradient id="areaGradient" x1="0%" x2="0%" y1="0%" y2="100%">
                    <stop offset="0%" stopColor="#c5a059"></stop>
                    <stop offset="100%" stopColor="transparent"></stop>
                  </linearGradient>
                </defs>
                <motion.path 
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, ease: "easeOut", delay: 0.6 }}
                  d="M0,80 Q50,70 100,50 T200,60 T300,30 T400,10" 
                  fill="none" 
                  stroke="url(#lineGradient)" 
                  strokeLinecap="round" 
                  strokeWidth="4"
                />
                <motion.path 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.15 }}
                  transition={{ duration: 1.5, delay: 2 }}
                  d="M0,80 Q50,70 100,50 T200,60 T300,30 T400,10 V100 H0 Z" 
                  fill="url(#areaGradient)"
                />
              </svg>
              <div className="flex justify-between mt-8 border-t border-secondary/5 pt-6">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <span key={day} className="text-[10px] font-black text-secondary/40 uppercase tracking-widest">{day}</span>
                ))}
              </div>
            </div>
          </motion.section>

          {/* Donut Chart & Product Progress */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-primary text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div>
                <h2 className="font-headline text-2xl font-bold tracking-tight">Supply Health</h2>
                <p className="text-white/40 text-[10px] font-black uppercase tracking-widest mt-1">Inventory fulfillment</p>
              </div>
              <motion.span whileTap={{ rotate: 180 }} className="material-symbols-outlined text-white/20 select-none">data_saver_on</motion.span>
            </div>
            <div className="space-y-8 relative z-10">
              <div className="flex justify-center py-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle className="stroke-white/10" cx="18" cy="18" fill="none" r="15.915" strokeWidth="4"></circle>
                    <motion.circle 
                      initial={{ strokeDasharray: "0 100" }}
                      animate={{ strokeDasharray: "82 18" }}
                      transition={{ duration: 2, ease: "circOut", delay: 1 }}
                      className="stroke-caramel-crust" 
                      cx="18" 
                      cy="18" 
                      fill="none" 
                      r="15.915" 
                      strokeDashoffset="25" 
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-white">82%</span>
                    <span className="text-[8px] uppercase font-black text-white/40 tracking-widest">Global Opt</span>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { name: 'Sourdough Stock', p: 88 },
                  { name: 'Butter Supply', p: 72 },
                  { name: 'Flour Reserves', p: 45 }
                ].map((p) => (
                  <div key={p.name} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-white/60">{p.name}</span>
                      <span className="text-caramel-crust">{p.p}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${p.p}%` }}
                        transition={{ duration: 1.5, delay: 1.5 }}
                        className="h-full bg-caramel-crust rounded-full shadow-[0_0_10px_rgba(136,82,0,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        {/* Quick Actions */}
        <section>
          <div className="flex justify-between items-end mb-8 px-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary tracking-tight">System Modules</h2>
              <p className="text-secondary text-[10px] font-black uppercase tracking-[0.2em] mt-1 opacity-50">Operational utilities</p>
            </div>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              className="text-secondary text-[10px] font-black uppercase tracking-widest bg-secondary/5 px-4 py-2 rounded-full"
            >
              Expand Console
            </motion.button>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {[
              { icon: 'add_box', label: 'Listing', sub: 'Add Seasonal' },
              { icon: 'restaurant_menu', label: 'Menu', sub: 'Curate Daily' },
              { icon: 'auto_awesome', label: 'Promos', sub: 'Campaigns' },
              { icon: 'query_stats', label: 'Insights', sub: 'Deep Metrics' },
              { icon: 'local_shipping', label: 'Logistics', sub: 'Fleet Mgmt' },
              { icon: 'tune', label: 'Config', sub: 'Initialize' }
            ].map((action) => (
              <motion.button 
                key={action.label}
                variants={itemVariants}
                whileHover={{ y: -5, backgroundColor: "var(--caramel-crust)", color: "white" }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center text-center p-8 bg-white/50 backdrop-blur-sm rounded-[32px] transition-all group border border-secondary/5 hover:border-transparent shadow-xl"
              >
                <span className="material-symbols-outlined text-caramel-crust mb-4 text-4xl group-hover:text-white transition-colors">{action.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary group-hover:text-white transition-colors">{action.label}</span>
                <span className="text-[8px] text-secondary mt-1 font-bold group-hover:text-white/60 transition-colors">{action.sub}</span>
              </motion.button>
            ))}
          </motion.div>
        </section>

        {/* Live Orders List */}
        <section className="bg-white/80 backdrop-blur-xl rounded-[48px] shadow-2xl overflow-hidden border border-secondary/5">
          <div className="px-12 py-10 flex justify-between items-center border-b border-secondary/5 bg-secondary/[0.02]">
            <div>
              <h2 className="font-headline text-4xl font-bold text-primary tracking-tighter">Live Dispatch</h2>
              <p className="text-[10px] text-secondary font-black uppercase tracking-[0.3em] mt-2 opacity-60">High-priority fulfillment queue</p>
            </div>
            <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-xl border border-secondary/5">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-secondary"></span>
              </div>
              <span className="text-[12px] font-black uppercase tracking-widest text-secondary">8 Orders Flowing</span>
            </div>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="divide-y divide-surface-container"
          >
            {[
              { name: 'Aditya Sharma', items: '2x Sourdough, 1x Rye Loaf', dist: 'Koramangala • 2.4km away', price: '₹840.00', status: 'Preparing', progress: '2/3', icon: '🥐', time: '2m ago', badge: 'VIP' },
              { name: 'Priya Das', items: '1x Herb Focaccia, 2x Cookies', dist: 'Indiranagar • 4.1km away', price: '₹620.00', status: 'En Route', progress: '3/3', icon: '🍞', time: '15m ago', accent: true },
              { name: 'Vikram Goel', items: '4x Assorted Cupcakes', dist: 'Whitefield • 8.6km away', price: '₹480.00', status: 'Queued', progress: '1/4', icon: '🧁', time: '22m ago' }
            ].map((order) => (
              <motion.div 
                key={order.name}
                variants={itemVariants}
                className={`px-8 py-6 flex items-center justify-between hover:bg-surface-container-low transition-colors group ${order.accent ? 'border-l-4 border-tertiary-container/30' : ''}`}
              >
                <div className="flex items-center gap-5">
                  <div className="relative">
                    <div className="text-2xl w-14 h-14 flex items-center justify-center bg-surface-container-high rounded-2xl group-hover:rotate-6 transition-transform shadow-inner">{order.icon}</div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-white rounded-full flex items-center justify-center border-2 border-surface-container shadow-sm">
                      <span className="material-symbols-outlined text-[12px] text-secondary">
                        {order.status === 'En Route' ? 'local_shipping' : order.status === 'Preparing' ? 'timer' : 'notifications_active'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold text-primary">{order.name}</p>
                      {order.badge && <span className="text-[8px] bg-primary/5 text-primary px-1.5 py-0.5 rounded border border-primary/10 font-black tracking-widest">{order.badge}</span>}
                    </div>
                    <p className="text-on-surface-variant text-xs mt-0.5 font-medium">{order.items}</p>
                    <div className="flex items-center gap-1 mt-1.5 opacity-60">
                      <span className="material-symbols-outlined text-[14px]">near_me</span>
                      <span className="text-[11px] font-bold tracking-tight">{order.dist}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-headline font-bold text-primary text-lg">{order.price}</p>
                  <p className="text-[9px] font-bold text-outline mb-2 uppercase tracking-tighter">Ordered {order.time}</p>
                  <div className="flex flex-col gap-1 items-end">
                    <span className="bg-secondary/10 text-secondary px-3 py-1 text-[9px] font-black tracking-widest uppercase rounded-full border border-secondary/20">{order.status}</span>
                    <div className="w-16 h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-secondary" 
                        style={{ width: `${eval(order.progress) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          <div className="p-6 text-center border-t border-surface-variant bg-surface-container/10">
            <motion.button 
              whileHover={{ x: 5 }}
              className="text-primary font-black text-[10px] tracking-[0.25em] uppercase hover:text-secondary transition-colors flex items-center justify-center gap-2 mx-auto"
            >
              Access Order Archive <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </motion.button>
          </div>
        </section>
      </main>
    </div>
  );
}
