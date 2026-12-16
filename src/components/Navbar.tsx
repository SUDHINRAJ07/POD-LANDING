import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EASE_POD } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';

interface NavbarProps {
  onOpenModal: () => void;
}

const NAV_LINKS = [
  { label: '5 Tools', href: '#tools' },
  { label: 'Output Studio', href: '#studio' },
  { label: 'Processing', href: '#processing' },
  { label: 'Book Trims', href: '#trims' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenModal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_POD }}
      className="sticky top-0 z-40 h-[72px] bg-white/85 dark:bg-[#0e1424]/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 h-full flex items-center justify-between">
        {/* POD Text Suite Brand Lockup */}
        <a href="#top" className="flex items-center space-x-2.5 sm:space-x-3">
          <PodBrandMark className="h-12 w-12 sm:h-14 sm:w-14 shrink-0" />
          <div>
            <span className="block text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-wide uppercase">
              POD TEXT SUITE
            </span>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Print Optimization Studio v1.0.2
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-2" aria-label="Main Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Primary Indigo Button */}
        <div className="hidden md:flex items-center">
          <button
            type="button"
            onClick={onOpenModal}
            className="rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/20 transition-all cursor-pointer"
          >
            Outputs Guide
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-[#0e1424] border-b border-slate-200 dark:border-slate-800 px-5 py-4 space-y-2 shadow-xl">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenModal();
            }}
            className="w-full mt-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white"
          >
            Outputs Guide
          </button>
        </div>
      )}
    </motion.header>
  );
};
