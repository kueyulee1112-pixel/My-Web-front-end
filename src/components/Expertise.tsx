/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Workflow, PenTool, Code2, Lightbulb } from 'lucide-react';
import { Discipline } from '../types';
import { disciplinesData } from '../data';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'polyline': Workflow,
  'pen-tool': PenTool,
  'code': Code2,
  'lightbulb': Lightbulb,
};

export default function Expertise() {
  return (
    <section
      id="services-section"
      className="py-20 md:py-32 bg-brand-surface-low border-y border-brand-tertiary/20"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Expertise Title Block */}
        <div className="mb-16 md:mb-20 text-center">
          <span className="font-sans text-xs md:text-sm font-semibold tracking-widest text-brand-secondary uppercase block mb-4">
            Expertise
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-brand-primary">
            Core Disciplines
          </h2>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {disciplinesData.map((discipline, index) => {
            const IconComponent = iconMap[discipline.iconName] || Lightbulb;
            const colSpanClass = discipline.colSpanDesktop === 2 ? 'md:col-span-2' : 'md:col-span-1';

            return (
              <motion.div
                key={discipline.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className={`bg-brand-surface-card p-8 md:p-10 ${colSpanClass} flex flex-col justify-between group hover:shadow-md hover:shadow-brand-primary/2 transition-all duration-300`}
              >
                <div>
                  {/* Icon Frame */}
                  <div className="mb-8 text-brand-primary group-hover:scale-110 transition-transform duration-300 origin-left inline-block">
                    <IconComponent size={36} className="stroke-[1.2]" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-display text-xl md:text-2xl text-brand-primary mb-4 font-medium tracking-tight">
                    {discipline.title}
                  </h3>
                  <p className="font-sans text-sm md:text-base text-brand-secondary mb-8 leading-relaxed font-light">
                    {discipline.description}
                  </p>
                </div>

                {/* Sub-skills Custom List (if present) */}
                {discipline.skills && (
                  <ul className="space-y-3 font-sans text-xs font-semibold text-brand-secondary uppercase tracking-widest mt-auto pt-6 border-t border-brand-tertiary/40">
                    {discipline.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-3">
                        <span className="w-8 h-[1px] bg-brand-secondary/40 group-hover:w-10 transition-all duration-300" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
