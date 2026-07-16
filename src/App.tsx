/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Portfolio from './components/Portfolio';
import Expertise from './components/Expertise';
import ContactModal from './components/ContactModal';
import ProjectDetailModal from './components/ProjectDetailModal';
import { Project } from './types';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-brand-bg text-brand-primary min-h-screen flex flex-col selection:bg-brand-primary selection:text-brand-bg font-sans overflow-x-hidden antialiased">
      {/* Sticky Header Navigation */}
      <Header
        onContactClick={() => setIsContactOpen(true)}
        onWorkClick={() => scrollToSection('portfolio-section')}
        onServicesClick={() => scrollToSection('services-section')}
      />

      <main className="flex-grow">
        {/* Hero Landing Stage */}
        <Hero
          onWorkClick={() => scrollToSection('portfolio-section')}
          onContactClick={() => setIsContactOpen(true)}
        />

        {/* Milestone Statistics Banner */}
        <Stats />

        {/* Selected Portfolio Works Grid */}
        <Portfolio
          onProjectClick={(project) => setSelectedProject(project)}
          onExploreAllClick={() => scrollToSection('services-section')}
        />

        {/* Core Disciplines Bento Section */}
        <Expertise />

        {/* Call to Action Section */}
        <section className="py-20 md:py-32 px-6 md:px-10 max-w-[1200px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-primary font-semibold mb-8 leading-none tracking-tight">
              Have a project in mind?
            </h2>
            <p className="font-sans text-base md:text-lg text-brand-secondary mb-12 max-w-xl mx-auto font-light leading-relaxed">
              We're always looking for ambitious collaborators who value design as a competitive advantage.
            </p>
            <button
              id="cta-talk-btn"
              onClick={() => setIsContactOpen(true)}
              className="inline-block bg-brand-primary text-brand-bg px-12 md:px-16 py-5 md:py-6 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-brand-primary/95 transition-all shadow-lg hover:shadow-xl hover:shadow-brand-primary/5 active:scale-[0.99] cursor-pointer"
            >
              Let's Talk
            </button>
          </motion.div>
        </section>
      </main>

      {/* Global Studio Footer */}
      <footer className="bg-brand-bg border-t border-brand-tertiary/40">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-10 py-12 max-w-[1200px] mx-auto gap-8 w-full">
          {/* Logo */}
          <div className="font-display text-2xl font-semibold tracking-tight text-brand-primary">
            AESTHETE
          </div>

          {/* Social Hotlinks */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-xs font-semibold uppercase tracking-widest">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-secondary hover:text-brand-primary underline decoration-brand-secondary/40 underline-offset-4 hover:decoration-brand-primary transition-all duration-300"
            >
              LinkedIn
            </a>
            <a
              href="https://dribbble.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-secondary hover:text-brand-primary underline decoration-brand-secondary/40 underline-offset-4 hover:decoration-brand-primary transition-all duration-300"
            >
              Dribbble
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-secondary hover:text-brand-primary underline decoration-brand-secondary/40 underline-offset-4 hover:decoration-brand-primary transition-all duration-300"
            >
              Instagram
            </a>
            <a
              href="mailto:studio@aesthete.design"
              className="text-brand-secondary hover:text-brand-primary underline decoration-brand-secondary/40 underline-offset-4 hover:decoration-brand-primary transition-all duration-300"
            >
              Email
            </a>
          </div>

          {/* Copyright notice */}
          <div className="font-sans text-[11px] font-semibold text-brand-secondary uppercase tracking-widest">
            © 2026 AESTHETE. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>

      {/* Interactive Modal Form Overlay */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Portfolio Item Zoom Detail Overlay */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
