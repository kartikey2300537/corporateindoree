/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Home, Building2, GraduationCap, Compass, ShieldCheck, Zap } from 'lucide-react';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  badge?: string;
}

export default function Features() {
  const featuresList: FeatureItem[] = [
    {
      id: 'srv-1',
      title: 'Work From Home Opportunities',
      description: 'Find remote jobs from companies across India.',
      icon: Home,
      badge: 'Remote'
    },
    {
      id: 'srv-2',
      title: 'Work From Office Jobs',
      description: 'Explore opportunities in Indore and major cities throughout India.',
      icon: Building2,
      badge: 'In-Office'
    },
    {
      id: 'srv-3',
      title: 'Fresher Opportunities',
      description: 'Start your professional journey with confidence.',
      icon: GraduationCap,
      badge: 'Freshers'
    },
    {
      id: 'srv-4',
      title: 'Career Guidance',
      description: 'Helping candidates discover the right career path.',
      icon: Compass,
      badge: 'Counseling'
    },
    {
      id: 'srv-5',
      title: 'Verified Opportunities',
      description: 'Connecting professionals with genuine opportunities.',
      icon: ShieldCheck,
      badge: '100% Genuine'
    },
    {
      id: 'srv-6',
      title: 'Faster Hiring Support',
      description: 'Making job discovery and applications easier.',
      icon: Zap,
      badge: 'Fast-Track'
    }
  ];

  return (
    <section id="features" className="relative px-6 py-24 sm:px-8 lg:px-12 bg-black border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold text-zinc-400 uppercase tracking-widest">Our Services</p>
          <h2 className="mt-4 font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Custom Career Solvers.
          </h2>
          <p className="mt-4 font-sans text-sm text-zinc-400 leading-relaxed font-light">
            We offer bespoke, direct, and incredibly fast job discovery services tailored for ambitious professionals across India.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.08 }}
                whileHover={{ y: -6, rotateX: 1.5, rotateY: -1.5, scale: 1.01 }}
                className="group relative flex flex-col justify-between rounded-xl border border-white/5 bg-white/5 p-8 transition-all duration-300 hover:border-white/20 hover:shadow-[0_15px_35px_rgba(255,255,255,0.02)]"
                style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
              >
                <div>
                  {/* Icon Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-neutral-950 text-white transition-colors group-hover:border-white/30 group-hover:bg-neutral-900">
                      <Icon className="h-5 w-5 text-zinc-400" />
                    </div>
                    {feature.badge && (
                      <span className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-zinc-300 uppercase tracking-wider">
                        {feature.badge}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <h3 className="mt-6 font-sans text-base font-semibold text-white tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-zinc-400 font-light">
                    {feature.description}
                  </p>
                </div>

                {/* Micro Border Glow Effect */}
                <div className="absolute inset-x-0 bottom-0 h-[2px] w-full scale-x-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
