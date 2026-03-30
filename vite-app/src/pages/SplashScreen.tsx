import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  return (
    <main className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden bg-caramel-crust px-4 sm:px-6 md:px-8 py-8 md:py-16 selection:bg-white selection:text-caramel-crust">
      
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30 select-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`passing-line-${i}`}
            initial={{ y: -200, x: `${(i * 25) - 30}vw`, opacity: 0 }}
            animate={{ 
              y: '120vh',
              x: `${(i * 25) + 30}vw`,
              opacity: [0, 1, 1, 0] 
            }}
            transition={{ 
              duration: 5 + (i % 3) * 2, 
              repeat: Infinity, 
              ease: "linear",
              delay: i * 1.5 
            }}
            className="absolute top-0 w-[1px] h-32 md:h-64 bg-gradient-to-b from-transparent via-white to-transparent transform -rotate-[35deg] blur-[1px]"
          />
        ))}
      </div>

      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 md:-top-40 -left-20 md:-left-40 w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full border border-white/10 pointer-events-none"
      />
      <motion.div 
        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -right-20 md:-right-40 w-48 md:w-96 h-48 md:h-96 rounded-full bg-white/5 blur-[80px] md:blur-[120px] pointer-events-none"
      />
      
      <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
        
        {/* Left Side: Brand Story */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6 md:space-y-10 lg:space-y-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-2xl md:rounded-[32px] lg:rounded-[40px] border-2 border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-xl shadow-2xl relative group"
          >
            <svg className="w-12 h-12 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white fill-current group-hover:scale-110 transition-transform duration-500" viewBox="0 0 100 100">
              <path d="M50 5 L95 27.5 L95 72.5 L50 95 L5 72.5 L5 27.5 Z" fill="none" stroke="currentColor" strokeWidth="1.5"></path>
              <path d="M20 35 Q50 20 80 35 Q50 50 20 35" fill="none" stroke="currentColor" strokeWidth="1"></path>
              <text className="font-headline text-3xl font-bold italic tracking-widest" textAnchor="middle" x="50" y="62">YS</text>
            </svg>
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 md:-inset-4 border border-white/5 rounded-2xl md:rounded-[48px]"
            />
          </motion.div>
          
          <div className="space-y-3 md:space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-headline text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black text-white leading-[0.85] tracking-tighter"
            >
              Yorkshire <br />
              <span className="italic font-light opacity-80">Bakehouse</span>
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="space-y-3 md:space-y-6 flex flex-col items-center lg:items-start"
            >
              <p className="text-white/80 text-sm sm:text-base md:text-lg lg:text-xl font-medium tracking-[0.15em] md:tracking-[0.2em] uppercase max-w-md">
                Baked with love. No preservatives, ever.
              </p>
              <div className="flex items-center gap-2 md:gap-4 text-white/50 text-[10px] sm:text-xs md:text-sm font-black uppercase tracking-[0.2em] md:tracking-[0.3em]">
                <span className="material-symbols-outlined text-[14px] md:text-[18px]">location_on</span>
                <span>Sushant Lok-1, • Gurugram</span>
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="flex flex-col sm:flex-row gap-3 md:gap-6 w-full max-w-md"
          >
            <motion.button 
              whileHover={{ scale: 1.02, y: -5 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/home')}
              className="flex-grow py-4 md:py-6 lg:py-7 bg-white text-caramel-crust font-black text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase rounded-xl md:rounded-2xl shadow-2xl flex items-center justify-center gap-3 md:gap-4 group"
            >
              Order Now
              <span className="material-symbols-outlined text-base md:text-lg group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.1)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/menu')}
              className="flex-grow py-4 md:py-6 lg:py-7 bg-transparent border-2 border-white/20 text-white font-black text-[9px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase rounded-xl md:rounded-2xl transition-all"
            >
              Browse Menu
            </motion.button>
          </motion.div>
        </div>

        {/* Right Side: Visual — hidden on mobile, shown from lg */}
        <motion.div 
          initial={{ opacity: 0, x: 100, rotate: 5 }}
          animate={{ opacity: 1, x: 0, rotate: -2 }}
          transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
          className="hidden lg:block relative"
        >
          <div className="absolute inset-0 bg-white/10 rounded-[80px] blur-[100px] -z-10 scale-90" />
          <motion.div 
            whileHover={{ rotate: 0, scale: 1.02 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[60px] xl:rounded-[80px] overflow-hidden shadow-[0_80px_120px_-20px_rgba(0,0,0,0.5)] aspect-[4/5] border-[12px] xl:border-[16px] border-white/5"
          >
            <img 
              alt="Artisan sourdough" 
              className="w-full h-full object-cover scale-110" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDV4Kqv2N7oEGEG8f-ycboHsCeNVSTU9I2zKwj_wQeAKV4du-X6jgmg4fmeIhvXeXe4yY5k7V17_udCMQHHlMorlevB5Gk_OZv2p9xRProSst0j5803PNQt5DrzThCOKHyuQELYz7Gaoh-gLbc0VhNRqFLx8Hzvhn7_ECGCYHcjdPqJxeOP1YnSUg0s_DRhRvryTkHasQk_FgK41A8rCbcTADU-d4Op3uM7-GXzaTsXjBL08MB0nReRTsMl7r_fVFib1Iti23tdYxU"
            />
            <div className="absolute inset-x-0 bottom-0 p-8 xl:p-12 bg-gradient-to-t from-black/80 to-transparent">
              <p className="font-headline text-xl xl:text-3xl text-white italic font-light">"The secret is in the rhythm of the fold."</p>
            </div>
          </motion.div>
          
          {/* Floating Element */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 xl:-top-12 -left-8 xl:-left-12 bg-white p-4 xl:p-8 rounded-2xl xl:rounded-[40px] shadow-2xl space-y-1 xl:space-y-2 border border-secondary/5"
          >
            <span className="material-symbols-outlined text-caramel-crust text-2xl xl:text-4xl">local_fire_department</span>
            <p className="font-black text-[7px] xl:text-[8px] uppercase tracking-widest text-secondary">Hearth Baked</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Footer Branding */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2 }}
        className="absolute bottom-6 md:bottom-12 flex gap-3 md:gap-4 items-center"
      >
        <div className="w-8 md:w-12 h-[1px] bg-white"></div>
        <p className="font-black text-[7px] md:text-[9px] uppercase tracking-[0.4em] md:tracking-[0.5em] text-white">Digital Atelier v4.0</p>
        <div className="w-8 md:w-12 h-[1px] bg-white"></div>
      </motion.div>
    </main>
  );
}
