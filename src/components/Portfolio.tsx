/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';
import { projectsData } from '../data';

interface PortfolioProps {
  onProjectClick: (project: Project) => void;
  onExploreAllClick: () => void;
}

export default function Portfolio({ onProjectClick, onExploreAllClick }: PortfolioProps) {
  return (
    <section
      id="portfolio-section"
      className="py-20 md:py-32 px-6 md:px-10 max-w-[1200px] mx-auto w-full"
    >
      {/* Portfolio Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-20 gap-6">
        <div>
          <span className="font-sans text-xs md:text-sm font-semibold tracking-widest text-brand-secondary uppercase block mb-4">
            Portfolio
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-brand-primary">
            Selected Works
          </h2>
        </div>
        <button
          onClick={onExploreAllClick}
          className="font-sans text-xs md:text-sm font-semibold uppercase tracking-widest text-brand-primary border-b border-brand-primary pb-1 hover:text-brand-secondary hover:border-brand-secondary transition-colors duration-200 cursor-pointer flex items-center gap-1"
        >
          Explore All Projects
          <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Asymmetric Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-20 md:gap-y-24">
        {projectsData.map((project, index) => {
          // Asymmetry: Right side items (indices 1, 3) get extra padding-top on desktop
          const isRightColumn = index % 2 === 1;

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onProjectClick(project)}
              className={`group cursor-pointer flex flex-col ${
                isRightColumn ? 'md:pt-32' : 'pt-0'
              }`}
            >
              {/* Image Container with Custom Hover Aspect Ratio */}
              <div className="relative overflow-hidden mb-6 bg-brand-surface-container aspect-[4/5] md:aspect-[3/4]">
                <img
                  referrerPolicy="no-referrer"
                  src={project.imageUrl}
                  alt={project.altText}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-brand-primary/0 group-hover:bg-brand-primary/5 transition-colors duration-500" />
              </div>

              {/* Title & Metadata Layout */}
              <div className="flex justify-between items-start mt-2">
                <div>
                  <h3 className="font-display text-xl md:text-2xl text-brand-primary mb-1.5 font-medium tracking-tight">
                    {project.title}
                  </h3>
                  <p className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-secondary">
                    {project.category}
                  </p>
                </div>
                {/* Microinteraction Arrow */}
                <div className="text-brand-primary opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 ease-out p-1">
                  <ArrowRight size={18} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
