import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { SUITE_TOOLS } from '../data/suiteData';
import { EASE_POD } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';

interface FooterAndModalSectionProps {
  modalOpen: boolean;
  onOpenModal: () => void;
  onCloseModal: () => void;
}

export const FooterAndModalSection: React.FC<FooterAndModalSectionProps> = ({
  modalOpen,
  onOpenModal,
  onCloseModal,
}) => {
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalOpen, onCloseModal]);

  return (
    <>
      {/* Warm Linen Parchment Frosted Glass Footer */}
      <footer className="bg-gradient-to-b from-white/90 via-[#ececef]/90 to-[#e4e3f2]/85 backdrop-blur-xl text-neutral-600 border-t border-neutral-200/90 pt-14 sm:pt-16 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center space-x-3">
                <PodBrandMark className="h-13 w-13 shrink-0" />
                <div>
                  <span className="text-sm font-bold text-[#141416] uppercase tracking-wide">
                    POD TEXT SUITE
                  </span>
                  <p className="text-[11px] text-neutral-500">Print Optimization Studio v1.0.2</p>
                </div>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed max-w-sm">
                100% offline Windows studio for print-ready PDF books.
              </p>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenModal}
                className="btn-shimmer inline-flex items-center rounded-xl bg-gradient-to-r from-[#141416] to-[#28282d] hover:from-[#222226] hover:to-[#323238] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors cursor-pointer"
              >
                View All Outputs
              </motion.button>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#6b5ce7]">
                Core Modules
              </h4>
              <ul className="space-y-2 text-sm text-neutral-700">
                {SUITE_TOOLS.map((t) => (
                  <li key={t.id} className="flex items-center justify-between max-w-xs">
                    <a href="#studio" className="hover:text-[#6b5ce7] transition-colors">
                      {t.title}
                    </a>
                    <span className="font-mono-code text-xs text-neutral-400">{t.outputFile}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#6b5ce7]">
                Workspace Status
              </h4>
              <div className="rounded-xl bg-white/85 backdrop-blur-md border border-neutral-200 p-4 space-y-2.5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-bold text-[#141416]">
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>POD TEXT TOOL</span>
                  </div>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px]">
                    Active
                  </span>
                </div>
                <p className="font-mono-code text-[11px] text-neutral-500">
                  Offline Windows Studio &bull; 600 DPI
                </p>
                <div className="pt-2 border-t border-neutral-100 flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-semibold text-neutral-600">
                  <a href="#technology" className="hover:text-[#6b5ce7] transition-colors">Technology</a>
                  <a href="#processing" className="hover:text-[#6b5ce7] transition-colors">Processing</a>
                  <a href="#trims" className="hover:text-[#6b5ce7] transition-colors">Book Trims</a>
                  <a href="#pricing" className="hover:text-[#6b5ce7] transition-colors">Pricing</a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-200 pt-6 pr-14 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
            <div>&copy; 2026 POD Suite Technologies — POD Text Suite v1.0.2</div>
            <div>Ready for Amazon KDP, IngramSpark &amp; Print Presses</div>
          </div>
        </div>
      </footer>

      {/* Outputs Overview Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.25, ease: EASE_POD }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="pod-modal-title"
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#0e1424] border border-slate-200 dark:border-slate-700 p-5 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <PodBrandMark className="h-11 w-11 shrink-0" />
                  <div>
                    <h3 id="pod-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
                      POD Text Suite — 5 Tool Outputs
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Print Optimization Studio v1.0.2
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onCloseModal}
                  aria-label="Close outputs guide"
                  className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-2.5">
                {SUITE_TOOLS.map((t) => (
                  <div
                    key={t.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 dark:bg-[#131b2e] border border-slate-200 dark:border-slate-700 px-3.5 sm:px-4 py-3 text-xs"
                  >
                    <div className="flex items-center space-x-2 font-semibold text-slate-800 dark:text-white">
                      <CheckCircle2 className="h-4 w-4 text-[#7565f5]" />
                      <span>{t.title}</span>
                    </div>
                    <span className="font-mono-code font-bold text-[#6b5ce7]">
                      {t.outputFile}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={onCloseModal}
                  className="rounded-xl bg-gradient-to-r from-[#141416] to-[#28282d] hover:from-[#222226] hover:to-[#323238] px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
