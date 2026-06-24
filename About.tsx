/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { WHY_CHOOSE_US_ITEMS } from '../data/jobs';

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="relative px-6 py-24 sm:px-8 lg:px-12 bg-black border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">Why CorporateIndore</p>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Redefining Local Recruitment.
          </h2>
          <p className="mt-4 font-sans text-base text-neutral-400">
            A premium curation engine built on trust, design precision, and seamless experiences, engineered explicitly for the modern workforce of Indore.
          </p>
        </div>

        {/* Glass Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US_ITEMS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.01 }}
              className="relative overflow-hidden rounded-xl border border-white/5 bg-white/5 p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:shadow-[0_10px_30px_rgba(255,255,255,0.02)] group"
            >
              {/* Radial background highlight */}
              <div className="absolute -top-24 -left-24 -z-10 h-48 w-48 rounded-full bg-white/3 blur-[60px] transition-all duration-500 group-hover:scale-150" />
              
              <div className="flex gap-4 items-start">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-neutral-950 text-white transition-colors group-hover:border-white/30">
                  <CheckCircle2 className="h-4 w-4 text-zinc-400" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-white tracking-tight group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-sans text-xs text-zinc-400 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
