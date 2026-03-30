import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 10,
  },
  in: {
    opacity: 1,
    y: 0,
  },
  out: {
    opacity: 0,
    y: -10,
  },
};

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto'
    });

    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
          >
            <div className="w-24 h-24 md:w-32 md:h-32">
              <DotLottieReact
                src="/Loading1.lottie"
                loop
                autoplay
                speed={2.5}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={{
          type: 'tween',
          ease: 'anticipate',
          duration: 0.4,
        }}
        className={`w-full min-h-screen relative overflow-x-hidden ${isLoading ? 'hidden' : 'block'}`}
      >
        {children}
      </motion.div>
    </>
  );
};

export default PageWrapper;
