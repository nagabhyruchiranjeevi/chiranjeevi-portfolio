import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050816]"
          aria-label="Loading portfolio"
        >
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/30 bg-[#0a0f24] shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)]"
          >
            <span className="bg-gradient-to-br from-blue-400 via-indigo-400 to-purple-400 bg-clip-text font-display text-3xl font-extrabold tracking-tight text-transparent">
              NC
            </span>
            <motion.span
              className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-blue-400/90 border-r-purple-400/60"
              animate={{ rotate: 360 }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
            />
          </motion.div>
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 120, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: 'easeOut' }}
            className="mt-5 h-[2px] rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
