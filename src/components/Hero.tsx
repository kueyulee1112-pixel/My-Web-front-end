/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onWorkClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onWorkClick, onContactClick }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-[90vh] flex flex-col justify-center items-start px-6 md:px-10 max-w-[1200px] mx-auto w-full pt-36 pb-16 overflow-hidden"
    >
      {/* Background Radial Glow Effect matching Editorial Aesthetic */}
      <div 
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background: 'radial-gradient(circle at 30% 50%, rgba(212, 255, 89, 0.08) 0%, rgba(15, 15, 15, 0) 75%)'
        }}
      />

      <div className="max-w-3xl w-full flex-grow flex flex-col justify-center">
        {/* Animated Headline with theme accent */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-8xl font-bold tracking-[-0.03em] text-brand-primary leading-[0.95] mb-8"
        >
          世足賽 <br />冠軍賽： <span className="text-brand-accent font-light italic">西阿之戰</span>
        </motion.h1>

        {/* Animated Description Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans text-base md:text-lg text-brand-secondary mb-12 max-w-lg leading-relaxed font-light"
        >
          Building high-fidelity interfaces with Tailwind CSS and React. We focus on the intersection of professional performance and severe editorial design.
        </motion.p>

        {/* Animated Call-to-action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16"
        >
          <button
            id="hero-view-work"
            onClick={onWorkClick}
            className="bg-brand-accent text-[#0F0F0F] hover:opacity-90 px-8 py-4 font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          >
            View Work
            <ArrowUpRight size={16} />
          </button>
          <button
            id="hero-process"
            onClick={onContactClick}
            className="border border-brand-primary/20 hover:border-brand-accent text-brand-primary hover:bg-brand-accent/5 px-8 py-4 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Our Process
          </button>
        </motion.div>
      </div>

      {/* Structural Telemetry Indicators on the bottom of Hero */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="w-full grid grid-cols-2 sm:grid-cols-3 gap-10 pt-8 border-t border-brand-tertiary"
      >
        <div className="flex flex-col">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] mb-2 text-brand-secondary">Current Status</span>
          <span className="text-lg md:text-xl font-mono text-brand-primary font-medium tracking-tight">ACTIVE_ENV_TP</span>
        </div>
        <div className="flex flex-col">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] mb-2 text-brand-secondary">Studio Location</span>
          <span className="text-lg md:text-xl font-mono text-brand-primary italic underline decoration-brand-accent decoration-2">GLOBAL_STUDIO</span>
        </div>
        <div className="hidden sm:flex flex-col">
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] mb-2 text-brand-secondary">Design System</span>
          <span className="text-lg md:text-xl font-mono text-brand-primary tracking-tighter">EDITORIAL_v4.0</span>
        </div>
      </motion.div>
    </section>
  );
}
