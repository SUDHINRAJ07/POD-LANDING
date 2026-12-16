import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, CheckCircle2, Pause, Play } from 'lucide-react';
import { SUITE_TOOLS, type ToolId } from '../data/suiteData';
import { EASE_POD, PrepressWaveCanvas, SPRING_TACTILE } from './MotionPrimitives';

const CYCLE_MS = 4200;
const BEFORE_HOLD_MS = 750;
const SWEEP_END_MS = 2350;

const TOOL_COMPARISON_META: Record<
  ToolId,
  { beforeLabel: string; afterLabel: string; eyebrow: string; headlineVerb: string }
> = {
  align: {
    beforeLabel: 'UNALIGNED',
    afterLabel: '6-ZONE LOCK',
    eyebrow: '6-ZONE PAGE ALIGNMENT',
    headlineVerb: 'Lock Every Folio.',
  },
  border: {
    beforeLabel: '0mm EDGE',
    afterLabel: '+12mm TRIM',
    eyebrow: 'MILLIMETER MARGIN ENGINE',
    headlineVerb: 'Add Exact Gutters.',
  },
  convert: {
    beforeLabel: '150 DPI',
    afterLabel: '600 DPI',
    eyebrow: 'PRINT PRESS RENDERING',
    headlineVerb: 'Sharpen to 600 DPI.',
  },
  crop: {
    beforeLabel: 'STREAKS',
    afterLabel: 'CLEAN BOX',
    eyebrow: 'SCAN CLEANUP & CROP',
    headlineVerb: 'Erase Edge Streaks.',
  },
  resize: {
    beforeLabel: 'OFF-TRIM',
    afterLabel: 'A5 148×210',
    eyebrow: '6 BOOK TRIM TEMPLATES',
    headlineVerb: 'Fit Every Book Trim.',
  },
};

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const BeforeAfterSheet: React.FC<{
  toolId: ToolId;
  outputFile: string;
  revealPercent: number;
}> = ({ toolId, outputFile, revealPercent }) => {
  const afterComplete = revealPercent >= 98;
  const sweeping = revealPercent > 1 && revealPercent < 99;

  return (
    <motion.div
      key={toolId}
      initial={{ opacity: 0.65, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: EASE_POD }}
      className="relative h-[304px] w-[220px] sm:h-[378px] sm:w-[274px] rounded-2xl bg-white shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)] overflow-hidden select-none"
    >
      {/* Folded top-right page corner */}
      <div className="absolute top-0 right-0 w-7 h-7 bg-slate-100 border-b border-l border-slate-200 rounded-bl-lg z-30" />

      {/* Crisp PDF Ribbon */}
      <div className="absolute -left-1 top-8 z-30 rounded-r-lg bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 px-3.5 py-1 text-[11px] font-black text-white uppercase tracking-wider shadow-md">
        PDF
      </div>

      {/* BEFORE LAYER (Base layer visible right of beam as reveal wipes 0 -> 100%) */}
      <div className="absolute inset-0 bg-[#ece8dc] p-5 text-stone-800">
        {toolId === 'align' && (
          <>
            <div className="mt-12 px-1 space-y-2.5 font-serif text-[10px] leading-[1.45] text-stone-700/90">
              <div className="text-center font-bold text-[11px] tracking-wider uppercase text-stone-800">
                Chapter I
              </div>
              <p>
                Every printed book depends on consistent running headers and locked page numbers from page one to the final leaf.
              </p>
              <p>
                Raw scanned manuscripts often carry shifted folios bouncing left or drifting above the reading baseline.
              </p>
            </div>
            <span className="absolute bottom-7 left-10 -rotate-6 font-serif text-base font-bold text-amber-800">
              102
            </span>
          </>
        )}

        {toolId === 'border' && (
          <div className="relative h-full pt-12">
            {/* Red/amber thin tight trim warning border without clipping prose */}
            <div className="h-[222px] sm:h-[248px] border border-dashed border-amber-700/45 rounded px-2.5 py-2.5 space-y-2 font-serif text-[9px] sm:text-[9.5px] leading-[1.38] sm:leading-[1.42] text-stone-700/90">
              <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-stone-800">
                Chapter II
              </div>
              <p>
                Without millimeter spine gutter padding, book typography sits dangerously close to trim edges and binding folds.
              </p>
              <p>
                Binding glue and press guillotines risk slicing tight lines right off the leaf during finishing.
              </p>
              <span className="block pt-2 text-center font-serif text-xs font-bold text-amber-800">
                0 mm Margin
              </span>
            </div>
          </div>
        )}

        {toolId === 'convert' && (
          <div className="mt-12 px-1 space-y-2.5 font-serif text-[10px] leading-[1.45] text-stone-600/75 blur-[0.65px]">
            <div className="text-center font-bold text-[11px] tracking-wider uppercase text-stone-700">
              Chapter III
            </div>
            <p>
              Low-resolution 150 DPI drafts soften serif hairlines and leave fuzzy gray halos around printed words.
            </p>
            <p>
              Print presses demand crisp high-contrast letterforms ready for thermal plates and clean ink transfer.
            </p>
            <span className="block pt-4 text-center font-serif text-xs font-bold text-stone-600">
              150 DPI Draft
            </span>
          </div>
        )}

        {toolId === 'crop' && (
          <>
            <div className="absolute inset-y-0 left-0 w-2.5 bg-stone-800/85" />
            <div className="absolute inset-x-0 top-0 h-1.5 bg-stone-700/45" />
            <span className="absolute top-16 left-5 w-1.5 h-1.5 rounded-full bg-stone-700/75" />
            <span className="absolute bottom-20 right-4 w-1.5 h-1.5 rounded-full bg-stone-700/75" />
            <span className="absolute top-36 right-5 w-0.5 h-4 bg-stone-700/60" />
            <div className="mt-12 pl-3 pr-1 space-y-2.5 font-serif text-[10px] leading-[1.45] text-stone-700/90">
              <div className="text-center font-bold text-[11px] tracking-wider uppercase text-stone-800">
                Chapter IV
              </div>
              <p>
                Flatbed book scans introduce dark gutter spine streaks, black edge lines, and stray paper dust dots.
              </p>
              <p>
                Every stray speck wastes ink and spoils the crisp editorial impression of finished volumes.
              </p>
            </div>
          </>
        )}

        {toolId === 'resize' && (
          <div className="h-full pt-12 flex items-start justify-center">
            <div
              className="w-full border border-dashed border-amber-700/50 rounded px-3 py-3 space-y-2.5 font-serif text-[9.5px] leading-[1.4] text-stone-700/90 origin-center"
              style={{ transform: 'scaleX(1.03) scaleY(0.95) rotate(-1deg)' }}
            >
              <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-stone-800">
                Chapter V
              </div>
              <p>
                Mixed source dimensions and uncentered margins trigger immediate upload rejection on POD platforms.
              </p>
              <p>
                Unequal paper widths break twin-page symmetry across standard trade trim templates.
              </p>
              <div className="text-center font-mono-code text-[9px] font-bold text-amber-800 pt-1">
                Off-Trim Page
              </div>
            </div>
          </div>
        )}

        <span
          className={`absolute top-2.5 left-3 font-mono-code text-[8.5px] font-bold tracking-wider uppercase transition-opacity ${
            revealPercent > 40 ? 'opacity-0' : 'opacity-100 text-stone-600'
          }`}
        >
          Before
        </span>
      </div>

      {/* AFTER LAYER (Wipes smoothly LEFT -> RIGHT as revealPercent animates 0% -> 100%) */}
      <div
        className="absolute inset-0 bg-white p-5 text-slate-900"
        style={{ clipPath: `inset(0 ${Math.max(0, 100 - revealPercent)}% 0 0)` }}
      >
        {toolId === 'align' && (
          <>
            <div className="mt-12 px-1 space-y-2.5 font-serif text-[10px] leading-[1.45] text-slate-800">
              <div className="text-center font-bold text-[11px] tracking-wider uppercase text-indigo-950">
                Chapter I
              </div>
              <p>
                Every printed book depends on consistent running headers and locked page numbers from page one to the final leaf.
              </p>
              <p>
                Raw scanned manuscripts often carry shifted folios bouncing left or drifting above the reading baseline.
              </p>
            </div>
            <div className="absolute bottom-8 inset-x-4 border-t border-dashed border-indigo-400" />
            <span className="absolute bottom-3 inset-x-0 text-center font-mono-code text-sm font-bold text-indigo-600">
              102 &bull; Locked
            </span>
          </>
        )}

        {toolId === 'border' && (
          <div className="h-full pt-12 pb-2 px-1 sm:px-2 flex flex-col justify-between">
            <div className="h-[222px] sm:h-[248px] border border-dashed border-indigo-400 rounded-lg p-3 sm:p-4 bg-indigo-50/25 flex flex-col justify-between font-serif text-[9px] sm:text-[9.5px] leading-[1.38] sm:leading-[1.42] text-slate-800">
              <div className="space-y-2.5">
                <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-indigo-950">
                  Chapter II
                </div>
                <p>
                  Balanced millimeter gutters keep every letterform safely clear of spine folds and press trim edges.
                </p>
              </div>
              <div className="font-mono-code text-[8.5px] font-bold text-indigo-600 text-center bg-white/80 rounded py-1 border border-indigo-100">
                +12 mm Spine Gutter
              </div>
            </div>
          </div>
        )}

        {toolId === 'convert' && (
          <div className="mt-12 px-1 space-y-2.5 font-serif text-[10px] leading-[1.45] text-slate-950">
            <div className="text-center font-bold text-[11px] tracking-wider uppercase text-indigo-950">
              Chapter III
            </div>
            <p className="font-medium">
              Low-resolution 150 DPI drafts soften serif hairlines and leave fuzzy gray halos around printed words.
            </p>
            <p className="font-medium">
              Print presses demand crisp high-contrast letterforms ready for thermal plates and clean ink transfer.
            </p>
            <div className="pt-3 text-center">
              <span className="inline-block rounded bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono-code text-[9.5px] font-bold text-emerald-700">
                600 DPI Print Sharp
              </span>
            </div>
          </div>
        )}

        {toolId === 'crop' && (
          <div className="h-full pt-12 pb-2 px-1">
            <div className="relative h-[222px] sm:h-[248px] border border-emerald-400/75 rounded-md p-3 sm:p-4 flex flex-col justify-between font-serif text-[9px] sm:text-[9.5px] leading-[1.38] sm:leading-[1.42] text-slate-800">
              <span className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 border-t-2 border-l-2 border-emerald-500" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 border-t-2 border-r-2 border-emerald-500" />
              <span className="absolute -bottom-0.5 -left-0.5 w-2.5 h-2.5 border-b-2 border-l-2 border-emerald-500" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 border-b-2 border-r-2 border-emerald-500" />
              <div className="space-y-2.5">
                <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-indigo-950">
                  Chapter IV
                </div>
                <p>
                  Edge streaks, binding shadows, and stray dust specks erased cleanly across all 4 bright white margins.
                </p>
              </div>
              <div className="font-mono-code text-[8.5px] font-bold text-emerald-700 text-center bg-emerald-50/90 rounded py-1">
                Clean Trimmed Box
              </div>
            </div>
          </div>
        )}

        {toolId === 'resize' && (
          <div className="h-full pt-12 pb-2 flex items-start justify-center">
            <div className="w-[164px] h-[222px] sm:w-[186px] sm:h-[248px] border-2 border-indigo-500/80 rounded-lg bg-slate-50/80 p-3 sm:p-3.5 flex flex-col justify-between">
              <div className="space-y-2.5 font-serif text-[9.5px] leading-[1.4] text-slate-800">
                <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-indigo-950">
                  Chapter V
                </div>
                <p>
                  Proportionally centered onto standard book trim without stretching or distorting typography.
                </p>
              </div>
              <div className="text-center font-mono-code text-[9px] font-bold text-indigo-600 bg-indigo-50 rounded py-1 border border-indigo-100">
                A5 &bull; 148 &times; 210 mm
              </div>
            </div>
          </div>
        )}

        {/* Active Status Label Top Right beside corner fold */}
        <span className="absolute top-2.5 right-9 font-mono-code text-[8.5px] font-bold tracking-wider text-indigo-600 uppercase">
          After
        </span>
      </div>

      {/* Luminous Left-to-Right Laser Sweep Beam + Trailing Wash */}
      {sweeping && (
        <div
          className="pointer-events-none absolute inset-y-0 z-20"
          style={{ left: `${revealPercent}%` }}
        >
          <div className="absolute inset-y-0 -left-10 w-10 bg-gradient-to-r from-transparent via-indigo-400/15 to-cyan-400/30" />
          <div className="h-full w-[2.5px] bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_16px_#6366f1]" />
        </div>
      )}

      {/* Subtle Completed Toast inside Page when AFTER finishes */}
      {afterComplete && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.24, ease: EASE_POD }}
          className="absolute top-2 left-3 z-30 inline-flex items-center space-x-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[8px] font-mono-code font-bold text-emerald-700 shadow-sm"
        >
          <CheckCircle2 className="h-2.5 w-2.5 text-emerald-600" />
          <span>{outputFile}</span>
        </motion.div>
      )}
    </motion.div>
  );
};

export const HeroSection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [manualReveal, setManualReveal] = useState<number | null>(null);
  const [revealPercent, setRevealPercent] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), {
    stiffness: 180,
    damping: 22,
  });

  // Unified Before -> Sweep -> After Hold -> Next Tool Timeline
  useEffect(() => {
    if (manualReveal !== null) {
      setRevealPercent(manualReveal);
      return;
    }

    if (!autoCycle) {
      setRevealPercent(100);
      return;
    }

    if (prefersReduced) {
      setRevealPercent(0);
      const t1 = window.setTimeout(() => setRevealPercent(100), 1400);
      const t2 = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % SUITE_TOOLS.length);
      }, CYCLE_MS);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }

    let rafId = 0;
    const startTime = performance.now();

    const frameLoop = (now: number) => {
      const elapsed = now - startTime;

      if (elapsed < BEFORE_HOLD_MS) {
        setRevealPercent(0);
      } else if (elapsed < SWEEP_END_MS) {
        const t = (elapsed - BEFORE_HOLD_MS) / (SWEEP_END_MS - BEFORE_HOLD_MS);
        setRevealPercent(easeInOutCubic(t) * 100);
      } else if (elapsed < CYCLE_MS) {
        setRevealPercent(100);
      } else {
        setRevealPercent(0);
        setActiveIndex((prev) => (prev + 1) % SUITE_TOOLS.length);
        return;
      }

      rafId = requestAnimationFrame(frameLoop);
    };

    rafId = requestAnimationFrame(frameLoop);
    return () => cancelAnimationFrame(rafId);
  }, [activeIndex, autoCycle, manualReveal, prefersReduced]);

  const activeTool = SUITE_TOOLS[activeIndex] ?? SUITE_TOOLS[0];
  const compMeta = TOOL_COMPARISON_META[activeTool.id];

  const handleSelectTool = (idx: number) => {
    setManualReveal(null);
    setRevealPercent(0);
    setActiveIndex(idx);
  };

  const handleTogglePlay = () => {
    if (manualReveal !== null) {
      setManualReveal(null);
      setRevealPercent(0);
      setAutoCycle(true);
      return;
    }
    setAutoCycle((v) => !v);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const isAfterStage = revealPercent >= 60;

  return (
    <section
      id="top"
      className="relative pod-hero-gradient text-white pt-10 pb-14 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 pod-studio-dots" aria-hidden="true" />
      <PrepressWaveCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          {/* LEFT: Clean Open Editorial Hero Typography Synced to Before -> After Phase */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <motion.p
              key={`eyebrow-${activeTool.id}`}
              initial={{ opacity: 0.45, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_POD }}
              className="text-[11px] sm:text-sm font-semibold italic tracking-[0.12em] sm:tracking-[0.14em] uppercase text-indigo-200/95"
            >
              0{activeIndex + 1} / 05 &bull; {compMeta.eyebrow} &bull; {activeTool.outputFile}
            </motion.p>

            <h1 className="text-[32px] sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-white">
              <span className="block">Optimize. Print.</span>
              <motion.span
                key={`headline-${activeTool.id}`}
                initial={{ opacity: 0.45, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: EASE_POD }}
                className="block bg-gradient-to-r from-indigo-200 via-cyan-200 to-purple-300 bg-clip-text text-transparent"
              >
                {compMeta.headlineVerb}
              </motion.span>
            </h1>

            <motion.div
              key={`desc-${activeTool.id}`}
              initial={{ opacity: 0.45, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: EASE_POD }}
              className="space-y-2 max-w-xl"
            >
              <p className="text-base sm:text-lg font-medium text-white/95">
                {activeTool.title} &mdash; <span className="text-indigo-200">{activeTool.description}</span>
              </p>
              <p className="text-sm leading-relaxed">
                <span
                  className={`transition-colors duration-300 ${
                    !isAfterStage ? 'text-amber-300 font-semibold' : 'text-indigo-200/60'
                  }`}
                >
                  Before: {activeTool.inputSummary}
                </span>{' '}
                <span className="text-indigo-300/70">&rarr;</span>{' '}
                <span
                  className={`transition-colors duration-300 ${
                    isAfterStage ? 'text-emerald-300 font-semibold' : 'text-indigo-200/70'
                  }`}
                >
                  After: {activeTool.outputSummary}
                </span>
              </p>
            </motion.div>

            {/* Two Clean Reference Buttons (Solid + Outline, Touch-Friendly on Mobile) */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
              <motion.a
                href="#studio"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TACTILE}
                className="btn-shimmer group inline-flex items-center justify-center space-x-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/30 w-full sm:w-auto"
              >
                <span>Test 5-Tool Studio</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#processing"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center justify-center rounded-lg border border-white/40 hover:border-white/75 hover:bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors w-full sm:w-auto"
              >
                <span>See 398-Page Run</span>
              </motion.a>
            </div>

            {/* Minimal Hairline Progress Stepper Synced to Sweep Completion */}
            <div className="flex items-center gap-3 sm:gap-4 pt-2 sm:pt-3 max-w-md">
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 flex-1">
                {SUITE_TOOLS.map((tool, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => handleSelectTool(idx)}
                      aria-label={`Preview ${tool.title}`}
                      className="group text-left cursor-pointer py-1.5"
                    >
                      <span
                        className={`block text-[9.5px] sm:text-[10px] font-mono-code font-semibold mb-1.5 transition-colors ${
                          active ? 'text-white' : 'text-indigo-200/50 group-hover:text-indigo-200'
                        }`}
                      >
                        {tool.shortTitle.split(' ')[0]}
                      </span>
                      <span className="relative block h-[3px] w-full rounded-full bg-white/15 overflow-hidden">
                        {active ? (
                          <span
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-300 via-cyan-300 to-emerald-400"
                            style={{ width: `${Math.max(8, revealPercent)}%` }}
                          />
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleTogglePlay}
                aria-label={autoCycle && manualReveal === null ? 'Pause showcase' : 'Play showcase'}
                className="inline-flex items-center space-x-1 text-xs font-mono-code text-indigo-200/80 hover:text-white transition-colors cursor-pointer shrink-0 pt-3"
              >
                {autoCycle && manualReveal === null ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
                <span>{autoCycle && manualReveal === null ? 'Auto' : 'Play'}</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Floating 3D Before-to-After Book Sweep */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_POD }}
            className="lg:col-span-6 flex flex-col items-center justify-center relative"
          >
            <div
              className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-indigo-500/25 blur-3xl"
              aria-hidden="true"
            />

            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 1100 }}
              className="relative flex flex-col items-center space-y-5"
            >
              <motion.div style={{ rotateX, rotateY }} className="relative py-3">
                <motion.div
                  animate={{ rotate: [8, 10, 8] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 translate-x-4 -translate-y-2.5 rounded-2xl bg-white/35 border border-white/30 backdrop-blur-md shadow-xl"
                />

                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <BeforeAfterSheet
                    toolId={activeTool.id}
                    outputFile={activeTool.outputFile}
                    revealPercent={revealPercent}
                  />
                </motion.div>
              </motion.div>

              {/* Synced Before -> After Progress Scrub Bar */}
              <div className="w-full max-w-[274px] space-y-2 text-center">
                <div className="flex items-center space-x-2.5">
                  <span
                    className={`text-[10px] font-mono-code font-bold shrink-0 transition-colors ${
                      !isAfterStage ? 'text-amber-300' : 'text-amber-300/45'
                    }`}
                  >
                    {compMeta.beforeLabel}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(revealPercent)}
                    aria-label="Compare before and after PDF output"
                    onChange={(e) => {
                      setAutoCycle(false);
                      setManualReveal(Number(e.target.value));
                    }}
                    className="w-full accent-indigo-400 h-1 cursor-pointer"
                  />
                  <span
                    className={`text-[10px] font-mono-code font-bold shrink-0 transition-colors ${
                      isAfterStage ? 'text-emerald-300' : 'text-emerald-300/45'
                    }`}
                  >
                    {compMeta.afterLabel}
                  </span>
                </div>

                <p className="text-xs font-mono-code text-indigo-200/85">
                  {activeTool.outputFile} &bull; 398 Pages in 2.25m &bull; 600 DPI
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
