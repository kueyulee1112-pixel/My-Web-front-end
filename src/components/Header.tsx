/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onContactClick: () => void;
  onWorkClick: () => void;
  onServicesClick: () => void;
}

export default function Header({ onContactClick, onWorkClick, onServicesClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMobileLinkClick = (callback: () => void) => {
    setIsMobileMenuOpen(false);
    callback();
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-brand-bg/90 backdrop-blur-md border-brand-tertiary py-4 shadow-lg'
          : 'bg-brand-bg/0 border-brand-tertiary/40 py-6'
      }`}
    >
      <div className="flex justify-between items-center px-6 md:px-10 max-w-[1200px] mx-auto w-full">
        {/* Logo Wordmark & Monospace status indicator */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-display text-2xl font-bold tracking-tighter text-brand-primary cursor-pointer hover:opacity-80 transition-opacity"
          >
            Kris Lee
          </button>
          
          {/* Laboratory & Editorial environment label */}
          <div className="hidden lg:flex items-center gap-2 text-[10px] font-mono tracking-widest text-brand-secondary/75 uppercase border-l border-brand-tertiary pl-6">
            <span>SYS_ENV_v2.6</span>
          </div>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          <button
            onClick={onWorkClick}
            className="font-sans text-[11px] font-semibold tracking-[0.2em] text-brand-primary hover:text-brand-accent transition-colors duration-200 uppercase cursor-pointer"
          >
            Work
          </button>
          <button
            onClick={onServicesClick}
            className="font-sans text-[11px] font-semibold tracking-[0.2em] text-brand-secondary hover:text-brand-accent transition-colors duration-200 uppercase cursor-pointer"
          >
            Services
          </button>
          <button
            onClick={onContactClick}
            className="font-sans text-[11px] font-semibold tracking-[0.2em] text-brand-secondary hover:text-brand-accent transition-colors duration-200 uppercase cursor-pointer"
          >
            Contact
          </button>
        </div>

        {/* Action Button & Hamburger Toggle with Pulsing Sensor */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 mr-2">
            <div className="w-8 h-8 rounded-full border border-brand-tertiary flex items-center justify-center">
              <div className="w-2 h-2 bg-brand-accent rounded-full animate-pulse"></div>
            </div>
            <span className="text-[10px] font-mono text-brand-secondary uppercase tracking-widest">Active_TP</span>
          </div>

          <button
            id="nav-hire-btn"
            onClick={onContactClick}
            className="hidden sm:inline-block bg-brand-accent text-[#0F0F0F] hover:opacity-90 font-mono text-[11px] font-bold uppercase tracking-wider px-6 py-2.5 transition-all duration-200"
          >
            Hire Me
          </button>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-brand-primary p-2 hover:bg-brand-surface-container transition-colors"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-brand-bg z-40 flex flex-col px-6 py-8 border-t border-brand-tertiary">
          <div className="flex flex-col gap-8 text-left mt-4">
            <button
              onClick={() => handleMobileLinkClick(onWorkClick)}
              className="font-display text-4xl font-semibold text-brand-primary text-left tracking-tight hover:text-brand-accent transition-colors"
            >
              Work
            </button>
            <button
              onClick={() => handleMobileLinkClick(onServicesClick)}
              className="font-display text-4xl font-semibold text-brand-primary text-left tracking-tight hover:text-brand-accent transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => handleMobileLinkClick(onContactClick)}
              className="font-display text-4xl font-semibold text-brand-primary text-left tracking-tight hover:text-brand-accent transition-colors"
            >
              Contact
            </button>
          </div>

          <div className="mt-auto pb-12">
            <button
              onClick={() => handleMobileLinkClick(onContactClick)}
              className="w-full bg-brand-accent text-[#0F0F0F] text-center py-4 font-mono text-sm font-bold uppercase tracking-widest flex items-center justify-center gap-2"
            >
              Hire Me
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
