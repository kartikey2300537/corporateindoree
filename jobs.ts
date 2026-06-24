/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LoadingScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
        >
          <div className="relative flex flex-col items-center">
            {/* Animated Logo Symbol */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-xl border border-white/20 bg-neutral-900/40 backdrop-blur-md"
            >
              {/* Inner glowing effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-white/0 to-white/10 opacity-50" />
              <span className="font-sans text-3xl font-extrabold tracking-wider text-white">CI</span>
              
              {/* Spinning subtle outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
                className="absolute inset-0 rounded-xl border-t-2 border-r-2 border-white/40"
                style={{ margin: '-4px' }}
              />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ letterSpacing: '0.1em', opacity: 0 }}
              animate={{ letterSpacing: '0.3em', opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.2 }}
              className="font-sans text-xl font-bold uppercase text-white"
            >
              CorporateIndore
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-2 font-mono text-[10px] tracking-widest text-neutral-400 uppercase"
            >
              Connecting Ambition with Opportunity
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
