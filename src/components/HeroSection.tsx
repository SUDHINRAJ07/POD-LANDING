import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SUITE_TOOLS, type ToolId } from '../data/suiteData';
import { EASE_POD, PrepressWaveCanvas, SPRING_TACTILE } from './MotionPrimitives';

const CYCLE_MS = 4200;
const BEFORE_HOLD_MS = 750;
const SWEEP_END_MS = 2350;

const TOOL_COMPARISON_META: Record<
  ToolId,
  {
    beforeLabel: string;
    afterLabel: string;
    eyebrow: string;
    headlineVerb: string;
    chipMetric: string;
  }
> = {
  align: {
    beforeLabel: 'UNALIGNED',
    afterLabel: '6-ZONE LOCK',
    eyebrow: '6-ZONE PAGE ALIGNMENT',
    headlineVerb: 'Lock Every Folio.',
    chipMetric: '6 Zones Locked',
  },
  border: {
    beforeLabel: '0mm EDGE',
    afterLabel: '+12mm TRIM',
    eyebrow: 'MILLIMETER MARGIN ENGINE',
    headlineVerb: 'Add Exact Gutters.',
    chipMetric: '+12 mm Gutter',
  },
  convert: {
    beforeLabel: '150 DPI',
    afterLabel: '600 DPI',
    eyebrow: 'PRINT PRESS RENDERING',
    headlineVerb: 'Sharpen to 600 DPI.',
    chipMetric: '600 DPI Press',
  },
  crop: {
    beforeLabel: 'STREAKS',
    afterLabel: 'CLEAN BOX',
    eyebrow: 'SCAN CLEANUP & CROP',
    headlineVerb: 'Erase Edge Streaks.',
    chipMetric: '0 Dust Specks',
  },
  resize: {
    beforeLabel: 'OFF-TRIM',
    afterLabel: 'A5 148×210',
    eyebrow: '6 BOOK TRIM TEMPLATES',
    headlineVerb: 'Fit Every Book Trim.',
    chipMetric: 'A5 148×210 mm',
  },
};

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const BeforeAfterSheet: React.FC<{
  toolId: ToolId;
  outputFile: string;
  revealPercent: number;
}> = ({ toolId, outputFile, revealPercent }) => {
  const afterComplete = revealPercent >= 96;
  const sweeping = revealPercent > 1 && revealPercent < 99;
  const phaseLabel = afterComplete
    ? 'AFTER'
    : revealPercent < 15
    ? 'BEFORE'
    : 'SCANNING';

  return (
    <motion.div
      key={toolId}
      initial={{ opacity: 0.72, scale: 0.96, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={SPRING_TACTILE}
      className="relative h-[264px] w-[196px] sm:h-[378px] sm:w-[274px] rounded-2xl bg-white border border-neutral-200 shadow-[0_24px_60px_-15px_rgba(117,101,245,0.24)] overflow-hidden select-none"
    >
      {/* Folded top-right page corner */}
      <div className="absolute top-0 right-0 w-6 h-6 sm:w-7 sm:h-7 bg-[#f4f3ff] border-b border-l border-neutral-200 rounded-bl-lg z-30" />

      {/* Crisp PDF Ribbon */}
      <div className="absolute -left-1 top-5 sm:top-8 z-30 rounded-r-lg bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7] px-2.5 sm:px-3.5 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-black text-white uppercase tracking-wider shadow-md">
        PDF
      </div>

      {/* Unclipped Phase Indicator Pill */}
      <span
        className={`absolute top-2 right-9 z-30 rounded px-1.5 py-0.5 font-mono-code text-[8px] font-bold tracking-wider uppercase transition-colors ${
          afterComplete
            ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
            : sweeping
            ? 'bg-[#f4f3ff] border border-[#c7bfff] text-[#6b5ce7]'
            : 'bg-[#f4f3ff] border border-neutral-200 text-neutral-700'
        }`}
      >
        {phaseLabel}
      </span>

      {/* BEFORE LAYER (Raw Aged Paper Input) */}
      <div className="absolute inset-0 bg-[#edeae2] p-3.5 sm:p-5 text-[#1c1c20]">
        {toolId === 'align' && (
          <>
            <div className="mt-9 sm:mt-12 px-1 space-y-1.5 sm:space-y-2.5 font-serif text-[8.5px] sm:text-[10px] leading-[1.34] sm:leading-[1.45] text-neutral-700/90">
              <div className="text-center font-bold text-[9.5px] sm:text-[11px] tracking-wider uppercase text-[#1c1c20]">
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
          <div className="relative h-full pt-9 sm:pt-12">
            <div className="h-[188px] sm:h-[248px] border border-dashed border-amber-700/45 rounded px-2 sm:px-2.5 py-2 sm:py-2.5 space-y-1.5 sm:space-y-2 font-serif text-[8.2px] sm:text-[9.5px] leading-[1.32] sm:leading-[1.42] text-neutral-700/90">
              <div className="text-center font-bold text-[9.5px] sm:text-[10.5px] tracking-wider uppercase text-[#1c1c20]">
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
          <div className="mt-9 sm:mt-12 px-1 space-y-1.5 sm:space-y-2.5 font-serif text-[8.5px] sm:text-[10px] leading-[1.34] sm:leading-[1.45] text-neutral-600/75 blur-[0.65px]">
            <div className="text-center font-bold text-[11px] tracking-wider uppercase text-neutral-700">
              Chapter III
            </div>
            <p>
              Low-resolution 150 DPI drafts soften serif hairlines and leave fuzzy gray halos around printed words.
            </p>
            <p>
              Print presses demand crisp high-contrast letterforms ready for thermal plates and clean ink transfer.
            </p>
            <span className="block pt-4 text-center font-serif text-xs font-bold text-neutral-600">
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
            <div className="mt-9 sm:mt-12 pl-2 sm:pl-3 pr-1 space-y-1.5 sm:space-y-2.5 font-serif text-[8.5px] sm:text-[10px] leading-[1.34] sm:leading-[1.45] text-neutral-700/90">
              <div className="text-center font-bold text-[11px] tracking-wider uppercase text-[#1c1c20]">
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
          <div className="h-full pt-9 sm:pt-12 flex items-start justify-center">
            <div
              className="w-full border border-dashed border-amber-700/50 rounded px-2.5 sm:px-3 py-2 sm:py-3 space-y-1.5 sm:space-y-2.5 font-serif text-[8.2px] sm:text-[9.5px] leading-[1.32] sm:leading-[1.4] text-neutral-700/90 origin-center"
              style={{ transform: 'scaleX(1.03) scaleY(0.95) rotate(-1deg)' }}
            >
              <div className="text-center font-bold text-[9.5px] sm:text-[10.5px] tracking-wider uppercase text-[#1c1c20]">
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
      </div>

      {/* AFTER LAYER (Wipes smoothly LEFT -> RIGHT as revealPercent animates 0% -> 100%) */}
      <div
        className="absolute inset-0 bg-white p-3.5 sm:p-5 text-slate-900"
        style={{ clipPath: `inset(0 ${Math.max(0, 100 - revealPercent)}% 0 0)` }}
      >
        {toolId === 'align' && (
          <>
            <div className="mt-9 sm:mt-12 px-1 space-y-1.5 sm:space-y-2.5 font-serif text-[8.5px] sm:text-[10px] leading-[1.34] sm:leading-[1.45] text-slate-800">
              <div className="text-center font-bold text-[11px] tracking-wider uppercase text-[#141416]">
                Chapter I
              </div>
              <p>
                Every printed book depends on consistent running headers and locked page numbers from page one to the final leaf.
              </p>
              <p>
                Raw scanned manuscripts often carry shifted folios bouncing left or drifting above the reading baseline.
              </p>
            </div>
            <div className="absolute bottom-8 inset-x-4 border-t border-dashed border-[#7565f5]/70" />
            <span className="absolute bottom-3 inset-x-0 text-center font-mono-code text-sm font-bold text-[#6b5ce7]">
              102 &bull; Locked
            </span>
          </>
        )}

        {toolId === 'border' && (
          <div className="h-full pt-9 sm:pt-12 pb-1.5 sm:pb-2 px-1 sm:px-2 flex flex-col justify-between">
            <div className="h-[188px] sm:h-[248px] border border-dashed border-[#7565f5]/70 rounded-lg p-2.5 sm:p-4 bg-[#ececef]/75 flex flex-col justify-between font-serif text-[8.2px] sm:text-[9.5px] leading-[1.32] sm:leading-[1.42] text-[#1c1c20]">
              <div className="space-y-2.5">
                <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-[#141416]">
                  Chapter II
                </div>
                <p>
                  Balanced millimeter gutters keep every letterform safely clear of spine folds and press trim edges.
                </p>
              </div>
              <div className="font-mono-code text-[8.5px] font-bold text-[#6b5ce7] text-center bg-white/95 rounded py-1 border border-neutral-200/90">
                +12 mm Spine Gutter
              </div>
            </div>
          </div>
        )}

        {toolId === 'convert' && (
          <div className="mt-9 sm:mt-12 px-1 space-y-1.5 sm:space-y-2.5 font-serif text-[8.5px] sm:text-[10px] leading-[1.34] sm:leading-[1.45] text-stone-950">
            <div className="text-center font-bold text-[11px] tracking-wider uppercase text-[#141416]">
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
          <div className="h-full pt-9 sm:pt-12 pb-1.5 sm:pb-2 px-0.5 sm:px-1">
            <div className="relative h-[188px] sm:h-[248px] border border-emerald-400/75 rounded-md p-2.5 sm:p-4 flex flex-col justify-between font-serif text-[8.2px] sm:text-[9.5px] leading-[1.32] sm:leading-[1.42] text-slate-800">
              <span className="absolute -top-0.5 -left-0.5 w-2.5 h-2.5 border-t-2 border-l-2 border-emerald-500" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 border-t-2 border-r-2 border-emerald-500" />
              <span className="absolute -bottom-0.5 -left-0.5 w-2.5 h-2.5 border-b-2 border-l-2 border-emerald-500" />
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 border-b-2 border-r-2 border-emerald-500" />
              <div className="space-y-2.5">
                <div className="text-center font-bold text-[10.5px] tracking-wider uppercase text-[#141416]">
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
          <div className="h-full pt-9 sm:pt-12 pb-1.5 sm:pb-2 flex items-start justify-center">
            <div className="w-[144px] h-[188px] sm:w-[186px] sm:h-[248px] border-2 border-[#7565f5]/75 rounded-lg bg-[#ececef]/65 p-2.5 sm:p-3.5 flex flex-col justify-between">
              <div className="space-y-1.5 sm:space-y-2.5 font-serif text-[8.2px] sm:text-[9.5px] leading-[1.32] sm:leading-[1.4] text-[#1c1c20]">
                <div className="text-center font-bold text-[9.5px] sm:text-[10.5px] tracking-wider uppercase text-[#141416]">
                  Chapter V
                </div>
                <p>
                  Proportionally centered onto standard book trim without stretching or distorting typography.
                </p>
              </div>
              <div className="text-center font-mono-code text-[9px] font-bold text-[#6b5ce7] bg-[#f4f3ff] rounded py-1 border border-neutral-200/90">
                A5 &bull; 148 &times; 210 mm
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Luminous Warm Copper-Amber Laser Sweep Beam + Spark Nodes */}
      {sweeping && (
        <div
          className="pointer-events-none absolute inset-y-0 z-20"
          style={{ left: `${revealPercent}%` }}
        >
          <div className="absolute inset-y-0 -left-14 w-14 bg-gradient-to-r from-transparent via-[#7565f5]/15 to-[#8b5cf6]/30" />
          <div className="h-full w-[2.5px] bg-gradient-to-b from-[#60a5fa] via-[#7565f5] to-[#a855f7] shadow-[0_0_16px_rgba(117,101,245,0.75)]" />
          <span className="absolute top-1 -left-[3px] h-2 w-2 rounded-full bg-[#60a5fa] shadow-[0_0_10px_#6c7df7]" />
          <span className="absolute bottom-1 -left-[3px] h-2 w-2 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
        </div>
      )}

      {/* Corner Registration Reticles + Output Saved Pill on Completion */}
      {afterComplete && (
        <>
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-2 z-20"
          >
            <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#7565f5]/70 rounded-tl-sm" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#7565f5]/70 rounded-bl-sm" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#7565f5]/70 rounded-br-sm" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={SPRING_TACTILE}
            className="absolute top-2 left-3 z-30 inline-flex items-center space-x-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[8px] font-mono-code font-bold text-emerald-700 shadow-sm"
          >
            <CheckCircle2 className="h-2.5 w-2.5 text-emerald-600" />
            <span>{outputFile}</span>
          </motion.div>
        </>
      )}
    </motion.div>
  );
};

interface HeroSectionProps {
  heroTrigger?: { toolId: ToolId; seq: number } | null;
  onOpenAdPrompt?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  heroTrigger,
  onOpenAdPrompt,
}) => {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const [manualReveal, setManualReveal] = useState<number | null>(null);
  const [revealPercent, setRevealPercent] = useState(0);

  useEffect(() => {
    if (!heroTrigger) return;
    const idx = SUITE_TOOLS.findIndex((t) => t.id === heroTrigger.toolId);
    if (idx >= 0) {
      setAutoCycle(true);
      setManualReveal(null);
      setRevealPercent(0);
      setActiveIndex(idx);
    }
  }, [heroTrigger]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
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
    setAutoCycle(true);
    setManualReveal(null);
    setRevealPercent(0);
    setActiveIndex(idx);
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
      className="relative pod-hero-gradient text-[#141416] pt-4 pb-8 sm:py-16 lg:py-20 border-b border-neutral-200/80 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 pod-studio-dots" aria-hidden="true" />
      <PrepressWaveCanvas />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8 lg:gap-10 items-center">
          {/* LEFT COPY COLUMN (Desktop Left, Mobile Second below Proof Image) */}
          <div className="order-2 lg:order-1 lg:col-span-6 space-y-2.5 sm:space-y-4">
            {onOpenAdPrompt && (
              <button
                type="button"
                onClick={onOpenAdPrompt}
                className="group inline-flex items-center space-x-2 rounded-full bg-white/90 hover:bg-white border border-[#dcd7fe] px-3 py-1 text-[11px] sm:text-xs font-semibold text-[#141416] shadow-xs transition-all cursor-pointer"
              >
                <span className="rounded-full bg-[#7565f5] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                  Promo
                </span>
                <span className="truncate">
                  398 Pages Fixed in 2.25m &bull; <span className="text-[#6b5ce7] font-bold group-hover:underline">Pick Your Issue &rarr;</span>
                </span>
              </button>
            )}

            <motion.p
              key={`eyebrow-${activeTool.id}`}
              initial={{ opacity: 0.45, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_POD }}
              className="text-xs sm:text-sm font-bold italic tracking-[0.12em] uppercase text-[#6b5ce7]"
            >
              0{activeIndex + 1} &bull; {activeTool.title}
            </motion.p>

            <h1 className="text-[28px] sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#141416]">
              <span className="block">Fix Rejected Books.</span>
              <motion.span
                key={`headline-${activeTool.id}`}
                initial={{ opacity: 0.45, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: EASE_POD }}
                className="block bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7] bg-clip-text text-transparent"
              >
                {compMeta.headlineVerb}
              </motion.span>
            </h1>

            <motion.div
              key={`desc-${activeTool.id}`}
              initial={{ opacity: 0.45, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: EASE_POD }}
              className="space-y-1 max-w-xl"
            >
              <p className="text-sm sm:text-base font-semibold text-[#1c1c20] leading-relaxed">
                {activeTool.title}
              </p>
              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
                {activeTool.description}
              </p>
              <p className="text-sm sm:text-base leading-relaxed">
                <span
                  className={`transition-colors duration-300 ${
                    !isAfterStage ? 'text-amber-700 font-semibold' : 'text-neutral-400'
                  }`}
                >
                  {activeTool.inputSummary}
                </span>{' '}
                <span className="text-neutral-400">&rarr;</span>{' '}
                <span
                  className={`transition-colors duration-300 ${
                    isAfterStage ? 'text-[#6b5ce7] font-semibold' : 'text-neutral-500'
                  }`}
                >
                  {activeTool.outputSummary}
                </span>
              </p>
            </motion.div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-4 pt-1">
              <motion.a
                href="#studio"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TACTILE}
                className="btn-shimmer group inline-flex items-center justify-center space-x-2 rounded-lg bg-gradient-to-r from-[#141416] to-[#28282d] hover:from-[#222226] hover:to-[#323238] px-6 py-3 sm:py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 w-full sm:w-auto"
              >
                <span>Explore Tools</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="#technology"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={SPRING_TACTILE}
                className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white/75 hover:bg-white hover:border-[#7565f5]/60 backdrop-blur-md px-6 py-3 sm:py-3.5 text-sm font-semibold text-[#1c1c20] transition-colors w-full sm:w-auto shadow-sm"
              >
                <span>How It Runs</span>
              </motion.a>
            </div>

            {/* Minimal Hairline Progress Stepper Synced to Sweep Completion */}
            <div className="pt-1 sm:pt-2 max-w-md">
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
                {SUITE_TOOLS.map((tool, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => handleSelectTool(idx)}
                      aria-label={`Preview ${tool.title}`}
                      className="group text-left cursor-pointer py-1"
                    >
                      <span
                        className={`block text-[9.5px] sm:text-[10px] font-mono-code font-semibold mb-1.5 transition-colors ${
                          active ? 'text-[#6b5ce7]' : 'text-neutral-400 group-hover:text-neutral-700'
                        }`}
                      >
                        {tool.shortTitle.split(' ')[0]}
                      </span>
                      <span className="relative block h-[3px] w-full rounded-full bg-[#e6e4f2] overflow-hidden">
                        {active ? (
                          <span
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
                            style={{ width: `${Math.max(8, revealPercent)}%` }}
                          />
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL PROOF (Desktop Right, Mobile Top) */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_POD }}
            className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center justify-center relative"
          >
            {/* Soft Dual Periwinkle-Violet Glow */}
            <div
              className="pointer-events-none absolute -top-6 right-8 w-64 h-64 rounded-full bg-[#c7d2fe]/45 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#c7c2ff]/35 blur-3xl"
              aria-hidden="true"
            />

            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{ perspective: 1100 }}
              className="relative flex flex-col items-center space-y-2.5 sm:space-y-5"
            >
              <motion.div style={{ rotateX, rotateY }} className="relative py-1.5 sm:py-3">
                {/* Fanned Translucent Deck Sheet 2 */}
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: [10, 12.5, 10] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 translate-x-6 -translate-y-3 rounded-2xl bg-white/60 border border-neutral-200 backdrop-blur-md shadow-lg"
                />

                {/* Fanned Translucent Deck Sheet 1 */}
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: [5, 6.5, 5] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute inset-0 translate-x-3 -translate-y-1.5 rounded-2xl bg-white/75 border border-neutral-200/90 backdrop-blur-lg shadow-xl"
                />

                {/* Levitating Active Proof Sheet */}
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

                {/* Orbiting Frosted Chip 1 (Top Right Metric) */}
                <motion.div
                  key={`chip-${activeTool.id}`}
                  initial={{ opacity: 0, x: 10, scale: 0.92 }}
                  animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1, y: [0, -5, 0] }}
                  transition={{
                    opacity: { duration: 0.3 },
                    y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="hidden sm:flex absolute -right-12 top-12 z-30 items-center space-x-2 rounded-xl bg-white/90 backdrop-blur-lg border border-neutral-200 px-3 py-1.5 shadow-lg"
                >
                  <span className="w-2 h-2 rounded-full bg-[#7565f5] animate-pulse" />
                  <span className="font-mono-code text-[11px] font-bold text-[#1c1c20]">
                    {compMeta.chipMetric}
                  </span>
                </motion.div>

                {/* Orbiting Frosted Chip 2 (Bottom Left Benchmark) */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:flex absolute -left-11 bottom-12 z-30 items-center space-x-1.5 rounded-xl bg-white/90 backdrop-blur-lg border border-neutral-200 px-3 py-1.5 shadow-lg"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#7565f5]" />
                  <span className="font-mono-code text-[11px] font-bold text-[#1c1c20]">
                    398p &bull; 2.25m
                  </span>
                </motion.div>
              </motion.div>

              {/* Synced Before -> After Progress Scrub Bar */}
              <div className="w-full max-w-[212px] sm:max-w-[274px]">
                <div className="flex items-center space-x-2.5">
                  <span
                    className={`text-[10px] font-mono-code font-bold shrink-0 transition-colors ${
                      !isAfterStage ? 'text-amber-700' : 'text-neutral-400'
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
                    className="w-full accent-[#7565f5] h-1.5 cursor-pointer"
                  />
                  <span
                    className={`text-[10px] font-mono-code font-bold shrink-0 transition-colors ${
                      isAfterStage ? 'text-[#6b5ce7]' : 'text-neutral-400'
                    }`}
                  >
                    {compMeta.afterLabel}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
