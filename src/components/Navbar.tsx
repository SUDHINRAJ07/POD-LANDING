import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { EASE_POD, SPRING_TACTILE } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';

interface NavbarProps {
  onOpenModal: () => void;
}

const NAV_LINKS = [
  { label: 'Modules', href: '#tools' },
  { label: 'Output Studio', href: '#studio' },
  { label: 'Technology', href: '#technology' },
  { label: 'Processing', href: '#processing' },
  { label: 'Book Trims', href: '#trims' },
  { label: 'Pricing', href: '#pricing' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      if (y < 240) {
        setActiveHref('');
        return;
      }

      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.href.slice(1));
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) current = link.href;
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: EASE_POD }}
      className={`sticky top-0 z-40 h-[64px] sm:h-[72px] backdrop-blur-xl border-b transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 border-neutral-200/90 shadow-md shadow-black/5'
          : 'bg-[#ececef]/85 border-neutral-200/70 shadow-xs'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 h-full flex items-center justify-between">
        {/* POD Text Suite Brand Lockup */}
        <a href="#top" className="group flex items-center space-x-2.5 sm:space-x-3">
          <PodBrandMark className="h-10 w-10 sm:h-14 sm:w-14 shrink-0 transition-transform duration-300 group-hover:scale-105" />
          <div>
            <span className="block text-[13px] sm:text-base font-bold text-[#141416] tracking-wide uppercase">
              POD TEXT SUITE
            </span>
            <p className="text-[10px] sm:text-[11px] text-neutral-500 font-medium leading-tight">
              Print Optimization Studio v1.0.2
            </p>
          </div>
        </a>

        {/* Desktop Nav Links with Scroll-Spy Sliding Pill */}
        <nav className="hidden lg:flex items-center space-x-1 xl:space-x-1.5" aria-label="Main Navigation">
          {NAV_LINKS.map((item) => {
            const active = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  active ? 'text-[#6b5ce7]' : 'text-neutral-600 hover:text-[#141416]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pod-nav-active-pill"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 rounded-xl bg-[#f4f3ff] border border-[#dcd7fe]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden lg:flex items-center">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={SPRING_TACTILE}
            onClick={onOpenModal}
            className="btn-shimmer rounded-xl bg-[#141416] hover:bg-[#2a2a30] px-4 py-2 text-xs font-bold text-white shadow-md shadow-black/15 transition-colors cursor-pointer"
          >
            Outputs Guide
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex lg:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            className="p-2 rounded-xl border border-neutral-200 bg-white/85 text-[#141416] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE_POD }}
            className="lg:hidden max-h-[calc(100vh-64px)] overflow-y-auto bg-white/95 backdrop-blur-xl border-b border-neutral-200 px-5 py-4 space-y-1.5 shadow-xl"
          >
            {NAV_LINKS.map((item) => {
              const active = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#f4f3ff] text-[#6b5ce7] border border-[#dcd7fe]'
                      : 'text-[#141416] hover:bg-[#f4f4f7] hover:text-[#7565f5]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenModal();
              }}
              className="w-full mt-2 rounded-xl bg-[#141416] px-4 py-2.5 text-xs font-bold text-white cursor-pointer"
            >
              Outputs Guide
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
