/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    discipline: 'product-design',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      // Reset form after a small timeout
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({ name: '', email: '', discipline: 'product-design', message: '' });
        onClose();
      }, 3000);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-primary/40 backdrop-blur-sm"
          />

          {/* Form Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="relative bg-brand-bg w-full max-w-lg p-8 md:p-10 shadow-xl border border-brand-tertiary/60 z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-brand-secondary hover:text-brand-primary transition-colors p-1 hover:bg-brand-surface-low rounded"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {isSuccess ? (
              /* Success Stage */
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="w-16 h-16 bg-brand-primary text-brand-bg rounded-full flex items-center justify-center mb-6">
                  <Check size={28} className="stroke-[2.5]" />
                </div>
                <h3 className="font-display text-2xl font-medium text-brand-primary mb-3">
                  Message Transmitted
                </h3>
                <p className="font-sans text-sm text-brand-secondary max-w-sm leading-relaxed">
                  Thank you for reaching out. The design studio will review your parameters and respond within 24 hours.
                </p>
              </div>
            ) : (
              /* Input Form Stage */
              <div>
                <span className="font-sans text-xs font-semibold tracking-widest text-brand-secondary uppercase block mb-2">
                  Inquire Studio
                </span>
                <h3 className="font-display text-2xl font-medium text-brand-primary mb-6">
                  Initiate a Collaboration
                </h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name field */}
                  <div>
                    <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-brand-secondary mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alexander Sterling"
                      className="w-full bg-transparent border-b border-brand-tertiary focus:border-brand-primary px-1 py-2 outline-none font-sans text-sm text-brand-primary transition-colors"
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-brand-secondary mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@sterling.co"
                      className="w-full bg-transparent border-b border-brand-tertiary focus:border-brand-primary px-1 py-2 outline-none font-sans text-sm text-brand-primary transition-colors"
                    />
                  </div>

                  {/* Discipline dropdown */}
                  <div>
                    <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-brand-secondary mb-1">
                      Discipline of Interest
                    </label>
                    <select
                      value={formData.discipline}
                      onChange={(e) => setFormData({ ...formData, discipline: e.target.value })}
                      className="w-full bg-transparent border-b border-brand-tertiary focus:border-brand-primary py-2 outline-none font-sans text-sm text-brand-primary cursor-pointer transition-colors"
                    >
                      <option value="product-design">Digital Product Design</option>
                      <option value="brand-systems">Brand Systems</option>
                      <option value="web-engineering">Web Engineering</option>
                      <option value="creative-direction">Creative Direction</option>
                    </select>
                  </div>

                  {/* Message textarea */}
                  <div>
                    <label className="block font-sans text-xs font-semibold uppercase tracking-wider text-brand-secondary mb-1">
                      Project Parameters
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Brief description of requirements..."
                      className="w-full bg-transparent border-b border-brand-tertiary focus:border-brand-primary px-1 py-2 outline-none font-sans text-sm text-brand-primary resize-none transition-colors"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-brand-primary hover:bg-brand-primary/90 disabled:bg-brand-secondary/40 text-brand-bg text-center py-4 font-sans text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                    >
                      {isSubmitting ? 'Transmitting...' : "Let's Talk"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
