/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { statsData } from '../data';

export default function Stats() {
  return (
    <section
      id="stats-section"
      className="w-full bg-brand-bg border-y border-brand-tertiary py-16 md:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-2 md:grid-cols-4 gap-10">
        {statsData.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
            className="flex flex-col relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[2px] before:bg-brand-accent/40"
          >
            <span className="font-mono text-3xl md:text-5xl text-brand-primary font-bold tracking-tight mb-2">
              {stat.value}
            </span>
            <span className="font-sans text-[10px] text-brand-secondary font-bold uppercase tracking-[0.2em] leading-normal">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
