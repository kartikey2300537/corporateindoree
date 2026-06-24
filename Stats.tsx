/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles, ArrowRight, PlusCircle, MessageSquare, ChevronDown } from 'lucide-react';

interface HeroProps {
  onExploreJobs: () => void;
  onPostJobClick: () => void;
}

export default function Hero({ onExploreJobs, onPostJobClick }: HeroProps) {
  const taglines = [
    "Your Dream Job Starts Here.",
    "Discover Opportunities. Build Your Future.",
    "From Indore To India — Your Career Journey Begins.",
    "Work From Home. Work From Office. Endless Opportunities.",
    "Connecting Ambition With Success.",
    "Careers That Move You Forward.",
    "Where Talent Meets Opportunity."
  ];

  return (
    <section
      id="hero"
      className="relative flex min-h-[98vh] flex-col items-center justify-between overflow-hidden px-6 pt-32 pb-12 sm:px-8 lg:px-12"
    >
      {/* Cinematic 3D animated background with floating particles */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />
        
        {/* Ambient glow centers */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[40%] bg-white/5 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-10 left-10 w-[30%] h-[30%] bg-zinc-900 rounded-full blur-[100px] opacity-40" />
        
        {/* Cinematic parallax lines */}
        <div className="absolute top-0 left-1/4 h-[180%] w-px rotate-[15deg] bg-gradient-to-b from-white/10 via-white/2 to-transparent opacity-30" />
        <div className="absolute top-0 right-1/4 h-[180%] w-px -rotate-[15deg] bg-gradient-to-b from-white/10 via-white/2 to-transparent opacity-30" />
      </div>

      <div className="my-auto mx-auto max-w-5xl text-center">
        {/* Premium Badge Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-block px-4 py-1.5 mb-8 rounded-full border border-white/10 bg-white/5 text-[9px] font-semibold uppercase tracking-[0.25em] text-zinc-300"
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-zinc-400" />
            CorporateIndore — Premium Career & Placement Platform
          </span>
        </motion.div>

        {/* Primary Cinematic Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="font-sans text-5xl font-extrabold tracking-tight mb-8 bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent leading-[1.1] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          "Connecting Talent <br className="hidden sm:inline" /> With Opportunity."
        </motion.h1>

        {/* Specific requested subheading */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mx-auto max-w-3xl text-sm sm:text-base md:text-lg text-zinc-400 font-light leading-relaxed mb-12"
        >
          CorporateIndore helps ambitious professionals discover career opportunities across Indore and all over India. From remote jobs to office-based roles, we make your job search simple, fast, and effective.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          {/* Start Your Career */}
          <button
            onClick={onExploreJobs}
            className="group flex w-full items-center justify-center gap-2 px-8 py-3.5 bg-zinc-900 border border-white/5 text-white font-bold rounded-full text-xs hover:bg-zinc-800 transition-all sm:w-auto cursor-pointer"
          >
            <span>Start Your Career</span>
          </button>

          {/* Contact on WhatsApp */}
          <a
            href="https://wa.me/919522277703"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-full items-center justify-center gap-2 px-8 py-3.5 bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] font-bold rounded-full text-xs hover:bg-[#25D366]/20 transition-all sm:w-auto cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 shrink-0" />
            <span>Contact on WhatsApp</span>
          </a>
        </motion.div>
      </div>

      {/* Cinematic Tagline Scrolling Marquee (Framer Motion looping track) */}
      <div className="w-full mt-12 overflow-hidden border-y border-white/5 bg-white/[0.01] py-4">
        <div className="relative flex w-full overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              ease: 'linear',
              duration: 35,
              repeat: Infinity,
            }}
            className="flex whitespace-nowrap gap-16 text-[11px] font-mono font-semibold uppercase tracking-widest text-zinc-500"
          >
            {/* Render items twice to allow seamless repeating loop */}
            {[...taglines, ...taglines].map((tag, idx) => (
              <span key={idx} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                <span>{tag}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scrolling Indicator with Smooth Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.8, duration: 1 }}
        onClick={onExploreJobs}
        className="mt-6 flex flex-col items-center justify-center gap-2 cursor-pointer group"
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-500 group-hover:text-white transition-colors">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-zinc-500 group-hover:text-white transition-colors" />
        </motion.div>
      </motion.div>
    </section>
  );
}
