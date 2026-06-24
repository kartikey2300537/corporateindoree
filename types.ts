/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface StatItemProps {
  key?: string | number;
  label: string;
  targetValue: number;
  suffix: string;
  description: string;
  index: number;
}

function StatColumn({ label, targetValue, suffix, description, index }: StatItemProps) {
  const [count, setCount] = useState(0);
  const columnRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(columnRef, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 2000;

    const animateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOutQuad = (t: number) => t * (2 - t);
      const easedProgress = easeOutQuad(progress);

      setCount(Math.floor(easedProgress * targetValue));

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      } else {
        setCount(targetValue);
      }
    };

    requestAnimationFrame(animateCount);
  }, [isInView, targetValue]);

  return (
    <div
      ref={columnRef}
      className={`text-center py-4 flex flex-col justify-center items-center ${
        index > 0 ? 'border-t border-white/5 sm:border-t-0 sm:border-l sm:pl-4' : ''
      }`}
    >
      <div className="text-2xl md:text-3xl font-bold tracking-tight text-white">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1 font-mono">
        {label}
      </div>
      <p className="text-[11px] text-zinc-600 mt-1 font-sans">{description}</p>
    </div>
  );
}

export default function Stats() {
  const statsData = [
    {
      label: 'Corporate Partners',
      targetValue: 10,
      suffix: '+',
      description: 'Verified employers'
    },
    {
      label: 'Successful Placements',
      targetValue: 20,
      suffix: '+',
      description: 'Matched opportunities'
    },
    {
      label: 'Hiring Support',
      targetValue: 24,
      suffix: '/7',
      description: 'Continuous assistance'
    }
  ];

  return (
    <section id="stats" className="relative z-10 px-6 py-10 sm:px-8 lg:px-12 bg-black">
      <div className="mx-auto max-w-7xl">
        <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-xl">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            {statsData.map((stat, idx) => (
              <StatColumn key={idx} index={idx} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
