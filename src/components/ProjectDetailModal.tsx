/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { X, Calendar, User, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-primary/45 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ type: 'spring', duration: 0.6, bounce: 0.1 }}
            className="relative bg-brand-bg w-full max-w-4xl shadow-2xl border border-brand-tertiary/60 z-10 overflow-hidden my-8 max-h-[90vh] flex flex-col md:flex-row"
          >
            {/* Close Icon */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 text-brand-secondary hover:text-brand-primary bg-brand-bg/80 backdrop-blur border border-brand-tertiary/20 p-2 rounded-full transition-colors"
              aria-label="Close details"
            >
              <X size={18} />
            </button>

            {/* Left Column: Big Project Photo */}
            <div className="w-full md:w-1/2 bg-brand-surface-container relative min-h-[250px] md:min-h-0">
              <img
                referrerPolicy="no-referrer"
                src={project.imageUrl}
                alt={project.altText}
                className="w-full h-full object-cover absolute inset-0"
              />
            </div>

            {/* Right Column: Text & Scope Details */}
            <div className="w-full md:w-1/2 p-8 md:p-10 overflow-y-auto max-h-[50vh] md:max-h-[85vh] flex flex-col justify-between">
              <div>
                <span className="font-sans text-xs font-semibold uppercase tracking-widest text-brand-secondary block mb-2">
                  {project.category}
                </span>
                <h3 className="font-display text-2xl md:text-3xl font-medium text-brand-primary mb-4 tracking-tight leading-none">
                  {project.title}
                </h3>

                {/* Metadata items */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 py-3 border-y border-brand-tertiary/40 mb-6 text-xs font-semibold text-brand-secondary uppercase tracking-wider">
                  <div className="flex items-center gap-1.5">
                    <User size={14} className="stroke-[1.8]" />
                    <span>Client: <span className="text-brand-primary">{project.client}</span></span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} className="stroke-[1.8]" />
                    <span>Year: <span className="text-brand-primary">{project.year}</span></span>
                  </div>
                </div>

                {/* Description */}
                <p className="font-sans text-sm md:text-base text-brand-secondary mb-8 leading-relaxed font-light">
                  {project.description}
                </p>

                {/* Scope items */}
                <div className="space-y-4">
                  <h4 className="font-sans text-xs font-semibold uppercase tracking-wider text-brand-primary">
                    Project Scope
                  </h4>
                  <ul className="space-y-2.5">
                    {project.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5 text-xs font-semibold text-brand-secondary uppercase tracking-widest">
                        <CheckCircle2 size={16} className="text-brand-primary shrink-0 mt-0.5 stroke-[1.5]" />
                        <span className="leading-tight">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action */}
              <div className="mt-10 pt-6 border-t border-brand-tertiary/40">
                <button
                  onClick={onClose}
                  className="w-full border border-brand-primary/60 hover:border-brand-primary text-brand-primary hover:bg-brand-surface-low text-center py-3 font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Return to Portfolio
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
