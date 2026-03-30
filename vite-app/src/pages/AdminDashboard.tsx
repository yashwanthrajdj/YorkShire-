import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import type { Product } from '../data/products';
import { formatInr } from '../lib/format';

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
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [toast, setToast] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    category: 'Cakes',
    description: '',
    price: 0,
    image: '',
    tag: ''
  });

  // Promo Code Engine State
  const [promos, setPromos] = useState([
    { id: 1, code: 'WINTER20', desc: 'Holiday 20% Discount', usage: '342/500', status: 'Active', value: '20% OFF' },
    { id: 2, code: 'FREELOCAL', desc: 'Zero Delivery Fee Local', usage: '89/∞', status: 'Active', value: 'FREE SHIP' },
    { id: 3, code: 'FLASH50', desc: 'Flash Sale', usage: '100/100', status: 'Exhausted', value: '50% OFF' },
  ]);

  // System Configuration State
  const [configs, setConfigs] = useState([
    { id: 'orders', name: 'Accepting Live Orders', desc: 'Toggle the main checkout pipeline to temporarily pause operations during peak overload.', active: true, tag: 'CRITICAL' },
    { id: 'surge', name: 'Dynamic Surge Pricing', desc: 'Automatically apply a flat +15% premium markup across all items during high demand.', active: false },
    { id: 'auto', name: 'Auto-Dispatch Assignment', desc: 'Let our AI instantly calculate routing and automatically assign delivery partners.', active: true, tag: 'BETA' },
  ]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Cakes',
      description: '',
      price: 0,
      image: '',
      tag: ''
    });
    setIsModalOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      image: product.image,
      tag: product.tag || ''
    });
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
      showToast('Product updated successfully!');
    } else {
      addProduct(formData);
      showToast('Product added to live menu!');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to completely remove this item from the active menu?')) {
      deleteProduct(id);
      showToast('Product deleted.');
    }
  };

  const togglePromo = (id: number) => {
    setPromos(prev =>
      prev.map(p => {
        if (p.id === id && p.status !== 'Exhausted') {
          const newStatus = p.status === 'Active' ? 'Paused' : 'Active';
          showToast(`Campaign ${p.code} is now ${newStatus}`);
          return { ...p, status: newStatus };
        }
        if (p.id === id && p.status === 'Exhausted') {
          showToast(`Cannot resume ${p.code}: Usage limit reached`);
        }
        return p;
      })
    );
  };

  const toggleConfig = (id: string) => {
    setConfigs(prev =>
      prev.map(c => {
        if (c.id === id) {
          showToast(`${c.name} ${!c.active ? 'Enabled' : 'Disabled'}`);
          return { ...c, active: !c.active };
        }
        return c;
      })
    );
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen pb-12 bg-background font-body text-on-surface">
      {/* Top Navigation Anchor */}
      <header className="bg-[#3d2b1f] text-[#fdf9f2] p-6 sticky top-0 z-40 shadow-lg border-b border-white/10">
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
              title="Return to Home"
            >
              <img alt="Chef Neha" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_uPG6daYWTDwEEauSHnJrAeUs46LXN52th4VlQee0txqEm-0bFqthdIMNiumUuLaw9NnuIzi98hdU2XH_Kg1lu6Jwgih53yrzEZ43ASZVR7_ZV8coWnAV9oNNIGXpCmZG-Lyu-Er5WsOEXFd5aMOV-UEw5QGcI_pCtew1ulZzBhcn63Z-vFP0xf2Qb4lTqBk3ugX_Ku-09dCrNQqXiKky_EWOS6gpR-BhTCuLJoQ3A5hof5S0r6JdCIjAiXh36FzQsa_dTAfe_gY"/>
            </motion.div>
          </div>
        </div>
      </header>
 
      <main className="max-w-7xl mx-auto px-4 md:px-6 mt-12 space-y-12">
        
        {/* Toast Notification */}
        <AnimatePresence>
          {toast && (
            <motion.div 
              initial={{ opacity: 0, y: -20, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={{ opacity: 0, y: -20, x: '-50%' }}
              className="fixed top-28 left-1/2 z-50 bg-[#3d2b1f] text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-white/20"
            >
              <span className="material-symbols-outlined text-caramel-crust">check_circle</span>
              <span className="text-sm font-bold tracking-widest uppercase">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* KPI Grid */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { label: 'Active Menu Items', val: products.length.toString(), change: 'LIVE', icon: 'restaurant_menu', color: 'text-blue-500' },
            { label: "Gross Revenue", val: '£1,240', change: '+8.4%', icon: 'payments', color: 'text-green-500' },
            { label: 'Loyal Patrons', val: '1.2k', change: '+4%', icon: 'group', color: 'text-purple-500' },
            { label: 'Customer CSAT', val: '4.9', change: '+0.2', icon: 'star', highlight: true, color: 'text-yellow-500' }
          ].map((item) => (
            <motion.div 
              key={item.label}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`bg-white/80 backdrop-blur-xl border border-secondary/5 p-8 shadow-2xl rounded-[32px] flex flex-col justify-between h-44 group transition-all hover:bg-white cursor-default ${item.highlight ? 'ring-2 ring-caramel-crust shadow-caramel-crust/10' : ''}`}
            >
              <div className="flex justify-between items-start">
                <div className={`p-3 bg-secondary/5 rounded-2xl group-hover:scale-110 transition-transform ${item.color}`}>
                  <span className="material-symbols-outlined">{item.icon}</span>
                </div>
                <span className="text-secondary font-black text-[10px] bg-secondary/5 px-2.5 py-1 rounded-full border border-secondary/10 uppercase tracking-tighter">{item.change}</span>
              </div>
              <div className="space-y-1">
                <h3 className="text-secondary text-[10px] uppercase tracking-[0.2em] font-black opacity-40">{item.label}</h3>
                <p className="text-4xl font-headline font-black text-primary tracking-tighter">{item.val}</p>
              </div>
            </motion.div>
          ))}
        </motion.section>

        {/* Quick Actions / System Modules */}
        <section>
          <div className="flex justify-between items-end mb-8 px-2">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary tracking-tight">System Modules</h2>
              <p className="text-secondary text-[10px] font-black uppercase tracking-[0.2em] mt-1 opacity-50">Operational utilities</p>
            </div>
          </div>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {[
              { icon: 'add_box', label: 'Listing', sub: 'Manage Inventory', onClick: () => scrollTo('inventory-section') },
              { icon: 'restaurant_menu', label: 'Storefront', sub: 'Home View', onClick: () => navigate('/home') },
              { icon: 'query_stats', label: 'Insights', sub: 'Deep Metrics', onClick: () => scrollTo('analytics-section') },
              { icon: 'local_shipping', label: 'Logistics', sub: 'Live Dispatch', onClick: () => scrollTo('logistics-section') },
              { icon: 'auto_awesome', label: 'Promos', sub: 'Campaigns', onClick: () => scrollTo('promos-section') },
              { icon: 'tune', label: 'Config', sub: 'System Settings', onClick: () => scrollTo('config-section') }
            ].map((action) => (
              <motion.button 
                key={action.label}
                variants={itemVariants}
                onClick={action.onClick}
                whileHover={{ y: -5, backgroundColor: "var(--color-primary)", color: "white", borderColor: "var(--color-primary)" }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center justify-center text-center p-6 bg-white/50 backdrop-blur-sm rounded-[32px] transition-all group border border-secondary/10 shadow-lg min-h-[140px]"
              >
                <span className="material-symbols-outlined text-caramel-crust mb-3 text-4xl group-hover:text-white transition-colors drop-shadow-sm">{action.icon}</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary group-hover:text-white transition-colors">{action.label}</span>
                <span className="text-[8px] text-secondary mt-1 font-bold group-hover:text-white/80 transition-colors uppercase tracking-tight">{action.sub}</span>
              </motion.button>
            ))}
          </motion.div>
        </section>

        {/* Visual Analytics Row */}
        <div id="analytics-section" className="grid lg:grid-cols-3 gap-8 scroll-mt-32">
          {/* Detailed Revenue Line Graph */}
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white/50 backdrop-blur-md p-10 rounded-[40px] shadow-2xl border border-secondary/10 overflow-hidden"
          >
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="font-headline text-3xl font-bold text-primary tracking-tight">Revenue Trajectory</h2>
                <p className="text-secondary text-xs font-bold uppercase tracking-widest mt-1 opacity-60">Past 7 days performance matrix</p>
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-white bg-caramel-crust px-4 py-2 rounded-full shadow-xl">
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
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, ease: "easeOut" }}
                  d="M0,80 Q50,70 100,50 T200,60 T300,30 T400,10" 
                  fill="none" 
                  stroke="url(#lineGradient)" 
                  strokeLinecap="round" 
                  strokeWidth="4"
                />
                <motion.path 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.15 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, delay: 1 }}
                  d="M0,80 Q50,70 100,50 T200,60 T300,30 T400,10 V100 H0 Z" 
                  fill="url(#areaGradient)"
                />
              </svg>
              <div className="flex justify-between mt-8 border-t border-secondary/10 pt-6">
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
            className="bg-[#3d2b1f] text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden ring-1 ring-[#c5a059]/30"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#c5a059] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
            <div className="flex justify-between items-start mb-10 relative z-10">
              <div>
                <h2 className="font-headline text-2xl font-bold tracking-tight">Supply Health</h2>
                <p className="text-[#c5a059] text-[10px] font-black uppercase tracking-widest mt-1">Inventory fulfillment</p>
              </div>
              <motion.span whileTap={{ rotate: 180 }} className="material-symbols-outlined text-white/30 select-none cursor-pointer">data_saver_on</motion.span>
            </div>
            <div className="space-y-8 relative z-10">
              <div className="flex justify-center py-4">
                <div className="relative w-32 h-32">
                  <svg className="w-full h-full -rotate-90 drop-shadow-2xl" viewBox="0 0 36 36">
                    <circle className="stroke-white/5" cx="18" cy="18" fill="none" r="15.915" strokeWidth="4"></circle>
                    <motion.circle 
                      initial={{ strokeDasharray: "0 100" }}
                      whileInView={{ strokeDasharray: "82 18" }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "circOut", delay: 0.5 }}
                      className="stroke-[#c5a059]" 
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
                    <span className="text-3xl font-black text-white tracking-tighter shadow-sm">82%</span>
                    <span className="text-[8px] uppercase font-black text-[#c5a059] tracking-widest mt-1">Global Opt</span>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { name: 'Sourdough Stock', p: 88 },
                  { name: 'Butter Supply', p: 72 },
                  { name: 'Flour Reserves', p: 45 }
                ].map((p, i) => (
                  <div key={p.name} className="space-y-2">
                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                      <span className="text-white/60">{p.name}</span>
                      <span className="text-[#c5a059]">{p.p}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5 shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${p.p}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.8 + (i * 0.2) }}
                        className="h-full bg-[#c5a059] rounded-full shadow-[0_0_10px_rgba(197,160,89,0.5)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        </div>

        {/* Campaign Promo Engine */}
        <section id="promos-section" className="bg-white/80 backdrop-blur-xl rounded-[48px] shadow-2xl overflow-hidden border border-secondary/10 scroll-mt-32">
          <div className="px-8 md:px-12 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-secondary/10 bg-surface-container-low/20">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tighter">Campaign Engine</h2>
              <p className="text-[10px] text-secondary font-black uppercase tracking-[0.3em] mt-2 opacity-60">Manage promotional codes & discounts</p>
            </div>
            <motion.button 
              onClick={() => showToast('Campaign creation is restricted to Managers')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-[#c5a059] text-[#3d2b1f] px-6 py-4 rounded-[2rem] shadow-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#b08e4f] transition-colors"
            >
              <span className="material-symbols-outlined text-base">auto_awesome</span> New Campaign
            </motion.button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-secondary/10">
            {promos.map((promo) => (
              <div key={promo.id} className="p-8 md:p-10 flex flex-col justify-between hover:bg-surface-container-low/30 transition-colors group">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="font-headline font-black text-2xl tracking-tighter text-primary bg-primary/5 px-4 py-1.5 rounded-2xl border border-primary/10">{promo.code}</span>
                    <span className={`px-3 py-1 text-[8px] font-black uppercase tracking-widest rounded-full ${promo.status === 'Active' ? 'bg-green-100 text-green-700' : promo.status === 'Paused' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>
                      {promo.status}
                    </span>
                  </div>
                  <h3 className="font-bold text-md text-primary mb-1">{promo.desc}</h3>
                  <p className="text-secondary/60 text-xs font-medium">{promo.value} • Limited Usage</p>
                </div>
                
                <div className="mt-8 pt-6 border-t border-secondary/10 flex items-center justify-between">
                  <div>
                     <p className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary/40">Redemptions</p>
                     <p className="font-bold text-primary tracking-tighter mt-1 text-lg">{promo.usage}</p>
                  </div>
                  <motion.button 
                    onClick={() => togglePromo(promo.id)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center justify-center w-12 h-12 rounded-full shadow-md transition-colors ${promo.status === 'Active' ? 'bg-white text-secondary hover:bg-red-50 hover:text-red-500' : promo.status === 'Paused' ? 'bg-white text-green-600 hover:bg-green-50' : 'bg-surface-container-high text-secondary/30 cursor-not-allowed'}`}
                    disabled={promo.status === 'Exhausted'}
                    title={promo.status === 'Active' ? 'Pause Campaign' : 'Resume Campaign'}
                  >
                    <span className="material-symbols-outlined text-xl">{promo.status === 'Active' ? 'pause' : 'play_arrow'}</span>
                  </motion.button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Global Configurations (Config) */}
        <section id="config-section" className="bg-[#3d2b1f] text-white rounded-[48px] shadow-2xl overflow-hidden scroll-mt-32">
          <div className="px-8 md:px-12 py-10 flex justify-between items-center border-b border-white/10 bg-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-error opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tighter shadow-sm text-white">Platform Settings</h2>
              <p className="text-[10px] text-white/50 font-black uppercase tracking-[0.3em] mt-2">Core system configuration variables</p>
            </div>
            <span className="material-symbols-outlined text-white/10 text-6xl absolute right-8 top-1/2 -translate-y-1/2 z-0">tune</span>
          </div>

          <div className="divide-y divide-white/5 relative z-10">
            {configs.map((config) => (
              <div key={config.id} className="p-8 md:px-12 py-8 flex items-center justify-between hover:bg-white/5 transition-colors group">
                <div className="max-w-[80%] pr-4 md:pr-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-headline font-bold text-xl tracking-tight text-white">{config.name}</h3>
                    {config.tag && (
                      <span className={`text-[8px] px-2 py-0.5 rounded font-black tracking-widest shadow-sm ${config.tag === 'CRITICAL' ? 'bg-error text-white' : 'bg-primary border border-secondary/30 text-secondary'}`}>
                        {config.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-white/60 text-sm leading-6 font-medium">{config.desc}</p>
                </div>
                
                <div 
                  className={`relative w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors shadow-inner ${config.active ? 'bg-green-500' : 'bg-white/10'}`}
                  onClick={() => toggleConfig(config.id)}
                >
                  <motion.div 
                    layout
                    className="w-6 h-6 bg-white rounded-full shadow-md"
                    animate={{ x: config.active ? 24 : 0 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="p-6 md:p-8 bg-black/20 text-center">
            <p className="text-[9px] font-black tracking-widest uppercase text-white/30 truncate">Bakehouse OS v2.4.1 • Core infrastructure strictly monitored</p>
          </div>
        </section>

        {/* Live Inventory Management */}
        <section id="inventory-section" className="bg-white/80 backdrop-blur-xl rounded-[48px] shadow-2xl overflow-hidden border border-secondary/10 scroll-mt-32">
          <div className="px-8 md:px-12 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-secondary/10 bg-surface-container-low/20">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tighter">Inventory Management</h2>
              <p className="text-[10px] text-secondary font-black uppercase tracking-[0.3em] mt-2 opacity-60">Control active menu offerings</p>
            </div>
            <motion.button 
              onClick={openAddModal}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-primary text-white px-6 py-4 rounded-[2rem] shadow-xl font-black text-[10px] uppercase tracking-widest hover:bg-[#3d2b1f]/90 transition-colors"
            >
              <span className="material-symbols-outlined text-base">add</span> Add New Product
            </motion.button>
          </div>
          
          <div className="overflow-x-auto relative">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-surface-container-low/50 text-secondary text-[10px] uppercase tracking-widest font-black border-b border-secondary/10">
                  <th className="px-8 py-5">Product</th>
                  <th className="px-8 py-5">Category</th>
                  <th className="px-8 py-5">Price</th>
                  <th className="px-8 py-5 text-right w-[180px]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container/50">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-surface-container-low/30 transition-colors group">
                    <td className="px-8 py-5 flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden border border-secondary/10 shadow-sm flex-shrink-0 bg-surface-container-low">
                        {product.image ? (
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-secondary/40 material-symbols-outlined">image</div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-primary">{product.name}</p>
                        <p className="text-xs text-on-surface-variant line-clamp-1 max-w-[200px] mt-0.5">{product.description}</p>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="bg-secondary/5 border border-secondary/10 text-secondary px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-full">{product.category}</span>
                    </td>
                    <td className="px-8 py-5 font-headline font-black text-primary text-lg tracking-tight">
                      {formatInr(product.price)}
                    </td>
                    <td className="px-8 py-5 text-right space-x-3 whitespace-nowrap">
                      <button onClick={() => openEditModal(product)}title="Edit Product" className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-blue-50/50 border border-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">edit</span>
                      </button>
                      <button onClick={() => handleDelete(product.id)} title="Remove Product" className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-red-50/50 border border-red-100 text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm">
                        <span className="material-symbols-outlined text-[18px]">delete</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {products.length === 0 && (
              <div className="p-16 flex flex-col items-center justify-center text-secondary/40">
                <span className="material-symbols-outlined text-6xl mb-4">inventory_2</span>
                <p className="font-bold uppercase tracking-widest text-xs">No active inventory.</p>
                <p className="text-secondary/30 text-xs mt-2 uppercase tracking-tight">Click 'Add New Product' to begin.</p>
              </div>
            )}
          </div>
        </section>

        {/* Live Orders List */}
        <section id="logistics-section" className="bg-white/80 backdrop-blur-xl rounded-[48px] shadow-2xl overflow-hidden border border-secondary/10 scroll-mt-32">
          <div className="px-8 md:px-12 py-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-secondary/10 bg-surface-container-low/20">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary tracking-tighter">Live Dispatch</h2>
              <p className="text-[10px] text-secondary font-black uppercase tracking-[0.3em] mt-2 opacity-60">High-priority fulfillment queue</p>
            </div>
            <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-full shadow-xl border border-secondary/5">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-caramel-crust opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-caramel-crust"></span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">8 Orders Flowing</span>
            </div>
          </div>
          <div className="divide-y divide-surface-container/50">
            {[
              { name: 'Aditya Sharma', items: '2x Sourdough, 1x Rye Loaf', dist: 'Koramangala • 2.4km', price: '₹840.00', status: 'Preparing', progress: '66%', icon: '🥐', time: '2m ago', badge: 'VIP' },
              { name: 'Priya Das', items: '1x Herb Focaccia, 2x Cookies', dist: 'Indiranagar • 4.1km', price: '₹620.00', status: 'En Route', progress: '100%', icon: '🍞', time: '15m ago', accent: true },
              { name: 'Vikram Goel', items: '4x Assorted Cupcakes', dist: 'Whitefield • 8.6km', price: '₹480.00', status: 'Queued', progress: '25%', icon: '🧁', time: '22m ago' }
            ].map((order) => (
              <div 
                key={order.name}
                className={`px-8 md:px-12 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-surface-container-low/30 transition-colors group ${order.accent ? 'border-l-4 border-l-[#c5a059]' : ''}`}
              >
                <div className="flex items-start md:items-center gap-6">
                  <div className="relative flex-shrink-0">
                    <div className="text-3xl w-16 h-16 flex items-center justify-center bg-surface-container-low rounded-[1.5rem] group-hover:rotate-6 group-hover:scale-105 transition-all shadow-inner border border-secondary/5">{order.icon}</div>
                    <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center border-2 border-white shadow-md">
                      <span className="material-symbols-outlined text-[14px] text-caramel-crust">
                        {order.status === 'En Route' ? 'local_shipping' : order.status === 'Preparing' ? 'local_fire_department' : 'notifications_active'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-3">
                      <p className="font-headline font-bold text-xl text-primary tracking-tight">{order.name}</p>
                      {order.badge && <span className="text-[9px] bg-[#3d2b1f] text-white px-2 py-0.5 rounded uppercase font-black tracking-widest shadow-sm">{order.badge}</span>}
                    </div>
                    <p className="text-on-surface-variant text-sm mt-1 mb-2 font-medium">{order.items}</p>
                    <div className="flex items-center gap-1.5 opacity-60 text-secondary">
                      <span className="material-symbols-outlined text-[14px]">near_me</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">{order.dist}</span>
                    </div>
                  </div>
                </div>
                <div className="text-left md:text-right border-t border-secondary/5 md:border-0 pt-6 md:pt-0">
                  <p className="font-headline font-black text-primary text-2xl tracking-tight leading-none mb-1">{order.price}</p>
                  <p className="text-[10px] font-black text-secondary/40 mb-3 uppercase tracking-widest text-outline">Ordered {order.time}</p>
                  <div className="flex flex-col md:items-end gap-2">
                    <span className={`px-4 py-1.5 text-[9px] font-black tracking-widest uppercase rounded-full border ${order.status === 'En Route' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                      {order.status}
                    </span>
                    <div className="w-32 h-1.5 bg-surface-container-high rounded-full overflow-hidden mt-1 shadow-inner">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: order.progress }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className={`h-full rounded-full ${order.status === 'En Route' ? 'bg-green-500' : 'bg-orange-500'}`} 
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-8 text-center border-t border-surface-container/50 bg-surface-container-low/10">
            <motion.button 
              whileHover={{ x: 5 }}
              className="text-primary font-black text-[10px] tracking-[0.25em] uppercase hover:text-caramel-crust transition-colors flex items-center justify-center gap-2 mx-auto"
            >
              Access Order Archive <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </motion.button>
          </div>
        </section>
      </main>

      {/* Editor Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3d2b1f]/60 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 30, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh] ring-1 ring-white/10"
            >
              <div className="bg-surface-container-low/50 p-6 md:p-8 flex justify-between items-center border-b border-secondary/10 backdrop-blur-sm">
                <h2 className="font-headline text-3xl font-black text-primary tracking-tighter">
                  {editingProduct ? 'Edit Product' : 'Create Listing'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-sm hover:bg-error hover:text-white border border-secondary/5 transition-all text-secondary">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
              
              <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 custom-scrollbar bg-white">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px] text-caramel-crust">cake</span> Product Name
                    </label>
                    <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-surface-container-low border border-secondary/10 rounded-2xl px-5 py-4 outline-none focus:border-caramel-crust focus:ring-4 focus:ring-caramel-crust/10 transition-all text-sm font-bold text-primary placeholder-secondary/30" placeholder="e.g. Midnight Truffle" />
                  </div>
                  <div className="space-y-2.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px] text-caramel-crust">category</span> Category
                    </label>
                    <div className="relative">
                      <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full bg-surface-container-low border border-secondary/10 rounded-2xl px-5 py-4 outline-none focus:border-caramel-crust focus:ring-4 focus:ring-caramel-crust/10 transition-all text-sm font-bold text-primary appearance-none pr-10">
                        {['Cakes', 'Cookies', 'Pastries', 'Cupcakes', 'Muffin Cakes', 'Breads'].map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-secondary pointer-events-none text-[20px]">expand_more</span>
                    </div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px] text-caramel-crust">payments</span> Base Price (₹)
                    </label>
                    <div className="relative">
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-primary font-black text-sm">₹</span>
                      <input type="number" min="0" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full bg-surface-container-low border border-secondary/10 rounded-2xl pl-10 pr-5 py-4 outline-none focus:border-caramel-crust focus:ring-4 focus:ring-caramel-crust/10 transition-all text-sm font-bold text-primary" placeholder="0" />
                    </div>
                  </div>
                  <div className="space-y-2.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                      <span className="material-symbols-outlined text-[14px] text-caramel-crust">sell</span> Promo Tag (Optional)
                    </label>
                    <input type="text" value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} className="w-full bg-surface-container-low border border-secondary/10 rounded-2xl px-5 py-4 outline-none focus:border-caramel-crust focus:ring-4 focus:ring-caramel-crust/10 transition-all text-sm font-bold text-primary placeholder-secondary/30" placeholder="e.g. Bestseller, Fresh" />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px] text-caramel-crust">subject</span> Rich Description
                  </label>
                  <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} rows={3} className="w-full bg-surface-container-low border border-secondary/10 rounded-[2rem] px-5 py-4 outline-none focus:border-caramel-crust focus:ring-4 focus:ring-caramel-crust/10 transition-all text-sm font-bold text-primary resize-none placeholder-secondary/30" placeholder="Provide a rich description of the baked item..." />
                </div>

                <div className="space-y-2.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-secondary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px] text-caramel-crust">image</span> Cover Image URL
                  </label>
                  <div className="flex gap-4 items-start">
                    <div className="flex-1">
                      <input type="text" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} className="w-full bg-surface-container-low border border-secondary/10 rounded-2xl px-5 py-4 outline-none focus:border-caramel-crust focus:ring-4 focus:ring-caramel-crust/10 transition-all text-sm font-bold text-primary placeholder-secondary/30" placeholder="https://..." />
                      <p className="text-[10px] text-secondary/50 font-bold uppercase tracking-widest mt-2 px-1">Must be an absolute HTTPS image link</p>
                    </div>
                    {formData.image && (
                      <div className="w-24 h-24 flex-shrink-0 rounded-[1.5rem] overflow-hidden border border-secondary/10 shadow-lg bg-surface-container-low">
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" onError={(e) => e.currentTarget.style.display = 'none'} />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 border-t border-secondary/10 bg-surface-container-low/50 backdrop-blur-sm flex justify-end gap-4">
                <button onClick={() => setIsModalOpen(false)} className="px-8 py-4 rounded-full text-[10px] font-black tracking-widest uppercase text-secondary hover:bg-white hover:shadow-sm border border-transparent hover:border-secondary/10 transition-all">Cancel</button>
                <button onClick={handleSave} className="px-10 py-4 rounded-full bg-[#3d2b1f] text-[#c5a059] text-[10px] font-black tracking-[0.2em] uppercase hover:bg-black hover:text-white transition-all shadow-xl flex items-center gap-2">
                  {editingProduct ? 'Save Modificaitons' : 'Publish Live'} <span className="material-symbols-outlined text-[16px]">{editingProduct ? 'save' : 'publish'}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
