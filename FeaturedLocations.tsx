/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, Sparkles, MessageSquare } from 'lucide-react';

interface CTAProps {
  onFindJobs: () => void;
  onGetStarted: () => void;
}

export default function CTA({ onFindJobs, onGetStarted }: CTAProps) {
  return (
    <section id="cta" className="relative px-6 py-28 sm:px-8 lg:px-12 bg-black overflow-hidden border-t border-white/5">
      
      {/* 3D Floating Orbs with Glowing Gradients */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* Glowing gradient backdrops */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-zinc-800/20 rounded-full blur-[80px]" />

        {/* Floating 3D Object 1 */}
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute left-10 top-12 h-16 w-16 hidden sm:block rounded-2xl border border-white/10 bg-gradient-to-tr from-white/10 to-transparent backdrop-blur-md opacity-25"
        />

        {/* Floating 3D Object 2 */}
        <motion.div
          animate={{
            y: [0, 20, 0],
            rotate: [360, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute right-12 bottom-12 h-20 w-20 hidden md:block rounded-full border border-white/10 bg-gradient-to-br from-white/10 via-transparent to-white/5 backdrop-blur-md opacity-20"
        />
      </div>

      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.01 }}
          className="relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-12 text-center backdrop-blur-xl sm:p-16 lg:p-20 transition-all duration-500 hover:border-white/10 hover:shadow-[0_20px_50px_rgba(255,255,255,0.02)]"
        >
          {/* Subtle line aesthetics */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          {/* Icon Badge */}
          <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-neutral-900 text-white mb-6">
            <Sparkles className="h-4 w-4 text-zinc-400 animate-pulse" />
          </div>

          {/* Main Headline */}
          <h2 className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            "Your Dream Job Starts Here."
          </h2>

          {/* Descriptive Text */}
          <p className="mx-auto mt-6 max-w-xl font-sans text-sm leading-relaxed text-zinc-400 font-light sm:text-base">
            Discover opportunities, connect with top companies, and take the next step in your career journey.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {/* Contact on WhatsApp */}
            <a
              href="https://wa.me/919522277703"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/20 bg-[#25D366]/10 px-8 py-3.5 font-sans text-xs font-bold text-[#25D366] hover:bg-[#25D366]/20 transition-all sm:w-auto cursor-pointer"
            >
              <MessageSquare className="h-4 w-4 text-[#25D366]" />
              <span>Contact on WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
