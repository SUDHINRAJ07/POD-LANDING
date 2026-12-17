import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Cpu, Sparkles, X, Zap } from 'lucide-react';
import { SUITE_TOOLS, type ToolId } from '../data/suiteData';
import { EASE_POD, SPRING_TACTILE } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';

interface AdWelcomePromptProps {
  open: boolean;
  onClose: () => void;
  onSelectIssue: (toolId: ToolId) => void;
  onExploreTech: () => void;
}

const AD_QUICK_PROMPTS: Array<{
  toolId: ToolId;
  issue: string;
  fix: string;
}> = [
  { toolId: 'align', issue: 'Page numbers shifting?', fix: 'Lock all 6 zones' },
  { toolId: 'border', issue: 'KDP cutting tight margins?', fix: 'Add mm gutters' },
  { toolId: 'convert', issue: 'Blurry 150 DPI PDF scans?', fix: 'Boost to 600 DPI' },
  { toolId: 'crop', issue: 'Scanner edge lines & dust?', fix: 'Auto-clean & crop' },
  { toolId: 'resize', issue: 'Wrong book trim dimensions?', fix: 'Fit A5 to A4 trim' },
];

export const AdWelcomePrompt: React.FC<AdWelcomePromptProps> = ({
  open,
  onClose,
  onSelectIssue,
  onExploreTech,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/55 backdrop-blur-md p-3.5 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_POD }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="pod-ad-prompt-title"
            className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white border border-neutral-200/90 shadow-[0_32px_90px_-20px_rgba(117,101,245,0.42)]"
          >
            {/* Top Commercial Ad Accent Banner */}
            <div className="bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7] px-5 py-3 text-white flex items-center justify-between gap-3">
              <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>Print-Ready Book Studio &bull; Offline Windows App</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close ad prompt"
                className="rounded-lg bg-white/15 hover:bg-white/25 p-1 text-white transition-colors cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7 space-y-5">
              {/* Brand + Main Ad Hook */}
              <div className="flex items-start gap-3.5">
                <PodBrandMark className="h-12 w-12 shrink-0" />
                <div className="space-y-1.5">
                  <div className="inline-flex items-center space-x-1.5 rounded-full bg-[#f4f3ff] border border-[#dcd7fe] px-2.5 py-0.5 text-[11px] font-mono-code font-bold text-[#6b5ce7]">
                    <Zap className="h-3 w-3" />
                    <span>398 Pages Fixed in 2.25 Mins</span>
                  </div>
                  <h2
                    id="pod-ad-prompt-title"
                    className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#141416] leading-snug"
                  >
                    Stop POD Upload Rejections Before You Publish.
                  </h2>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    Pick your book PDF issue below to preview the exact Before &rarr; After fix live on screen.
                  </p>
                </div>
              </div>

              {/* Interactive Prompt Selector Grid */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                  <span>What Do You Want To Fix Now?</span>
                  <span className="font-mono-code text-[#6b5ce7]">600 DPI Output</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {AD_QUICK_PROMPTS.map((item) => {
                    const tool = SUITE_TOOLS.find((t) => t.id === item.toolId);
                    return (
                      <motion.button
                        key={item.toolId}
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        transition={SPRING_TACTILE}
                        onClick={() => onSelectIssue(item.toolId)}
                        className="group flex items-center justify-between rounded-xl border border-neutral-200/90 bg-[#f4f4f7]/75 hover:bg-[#f4f3ff] hover:border-[#7565f5] px-3.5 py-2.5 text-left transition-all cursor-pointer"
                      >
                        <div className="min-w-0 pr-2">
                          <div className="text-xs font-bold text-[#141416] group-hover:text-[#6b5ce7] truncate">
                            {item.issue}
                          </div>
                          <div className="text-[11px] text-neutral-500 truncate">
                            {item.fix} &bull; {tool?.outputFile}
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-neutral-400 group-hover:text-[#6b5ce7] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </motion.button>
                    );
                  })}

                  {/* Quick link into Technology Engine */}
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={SPRING_TACTILE}
                    onClick={onExploreTech}
                    className="group flex items-center justify-between rounded-xl border border-[#dcd7fe] bg-[#f4f3ff] hover:border-[#7565f5] px-3.5 py-2.5 text-left transition-all cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-bold text-[#6b5ce7] truncate">
                        How Is It This Fast?
                      </div>
                      <div className="text-[11px] text-neutral-600 truncate">
                        See 7-Core Vision Tech Stack
                      </div>
                    </div>
                    <Cpu className="h-3.5 w-3.5 text-[#6b5ce7] shrink-0" />
                  </motion.button>
                </div>
              </div>

              {/* Bottom Commercial CTA Row */}
              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-t border-neutral-200/80">
                <div className="flex items-center space-x-1.5 text-xs text-neutral-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>Works offline &bull; Keeps typography safe</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-3.5 py-2 rounded-lg text-xs font-semibold text-neutral-500 hover:text-[#141416] hover:bg-neutral-100 transition-colors cursor-pointer"
                  >
                    Skip Intro
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIssue('align')}
                    className="btn-shimmer inline-flex items-center space-x-1.5 rounded-xl bg-gradient-to-r from-[#141416] to-[#28282d] hover:from-[#222226] hover:to-[#323238] px-4 py-2 text-xs font-bold text-white shadow-md cursor-pointer"
                  >
                    <span>Watch Live Demo</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
