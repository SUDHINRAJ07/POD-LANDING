import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, CheckCircle2, Pause, Play } from 'lucide-react';
import { BOOK_TEMPLATES, SUITE_TOOLS, type ToolId } from '../data/suiteData';
import { EASE_POD, Reveal, SPRING_TACTILE } from './MotionPrimitives';

interface InteractiveStudioSectionProps {
  activeId: ToolId;
  onSelectTool: (id: ToolId) => void;
}

/* -------------------------------------------------------------------------- */
/* LIVE TOOL SIMULATORS WITH UPGRADED LASER & SPRING MOTION                   */
/* -------------------------------------------------------------------------- */
type AlignZone = 'Top-Left' | 'Top-Center' | 'Top-Right' | 'Bottom-Left' | 'Bottom-Center' | 'Bottom-Right';

const ALIGN_ZONES: AlignZone[] = [
  'Top-Left',
  'Top-Center',
  'Top-Right',
  'Bottom-Left',
  'Bottom-Center',
  'Bottom-Right',
];

const AlignDemo: React.FC = () => {
  const [locked, setLocked] = useState(true);
  const [zone, setZone] = useState<AlignZone>('Bottom-Center');
  const [scanTrigger, setScanTrigger] = useState(0);

  const toggleLock = (next: boolean) => {
    setLocked(next);
    if (next) setScanTrigger((c) => c + 1);
  };

  const isTop = zone.startsWith('Top');
  const alignClass = zone.endsWith('Left')
    ? 'justify-start'
    : zone.endsWith('Right')
    ? 'justify-end'
    : 'justify-center';

  return (
    <div className="h-full flex flex-col space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          6-Zone Page Number Alignment
        </span>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-neutral-200/90">
          <button
            type="button"
            onClick={() => toggleLock(false)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              !locked ? 'bg-white text-[#7565f5] shadow-sm' : 'text-neutral-500'
            }`}
          >
            Raw Scattered
          </button>
          <button
            type="button"
            onClick={() => toggleLock(true)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              locked ? 'bg-[#7565f5] text-white shadow-sm' : 'text-neutral-500'
            }`}
          >
            Aligned Output
          </button>
        </div>
      </div>

      {/* Single Clean Fitted 6-Zone Book Page Stage (No 3 Mini Cards) */}
      <div className="relative flex-1 rounded-2xl border border-neutral-200/90 bg-[#f4f4f7]/80 p-4 sm:p-5 flex flex-col justify-between gap-4 overflow-hidden">
        <motion.div
          key={scanTrigger}
          initial={{ top: '0%', opacity: scanTrigger > 0 ? 0.9 : 0 }}
          animate={{ top: '100%', opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#7565f5] to-transparent shadow-[0_0_12px_#7565f5] z-20"
        />

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center flex-1">
          {/* Clean Single Typeset PDF Sheet */}
          <div className="sm:col-span-6 flex justify-center">
            <div className="relative h-[246px] w-[190px] rounded-xl bg-white border border-neutral-200/90 shadow-md p-4 flex flex-col justify-between overflow-hidden">
              {/* Top Folio Zone */}
              <div className={`relative h-7 flex items-center ${alignClass} border-b border-dashed border-neutral-200/90`}>
                {isTop && (
                  <motion.span
                    animate={{
                      x: locked ? 0 : -14,
                      y: locked ? 0 : 7,
                      rotate: locked ? 0 : -5,
                    }}
                    transition={SPRING_TACTILE}
                    className={`rounded-md px-2 py-0.5 font-mono-code text-[11px] font-bold ${
                      locked ? 'bg-[#7565f5] text-white shadow-sm' : 'bg-amber-100 text-[#6b5ce7]'
                    }`}
                  >
                    102
                  </motion.span>
                )}
              </div>

              {/* Crisp Typeset Prose */}
              <div className="space-y-1.5 font-serif text-[8.5px] leading-[1.4] text-neutral-700 py-2">
                <div className="text-center font-bold text-[9.5px] tracking-wider uppercase text-[#141416]">
                  Chapter I
                </div>
                <p>
                  Careful typography guides the reader smoothly down every column with balanced margins.
                </p>
                <p className="pt-1 text-[8px] italic text-[#7565f5] border-t border-slate-100">
                  1. Body text &amp; footnotes remain completely untouched.
                </p>
              </div>

              {/* Bottom Folio Zone */}
              <div className={`relative h-7 flex items-center ${alignClass} border-t border-dashed border-neutral-200/90`}>
                {!isTop && (
                  <motion.span
                    animate={{
                      x: locked ? 0 : 14,
                      y: locked ? 0 : -8,
                      rotate: locked ? 0 : 4,
                    }}
                    transition={SPRING_TACTILE}
                    className={`rounded-md px-2 py-0.5 font-mono-code text-[11px] font-bold ${
                      locked ? 'bg-[#7565f5] text-white shadow-sm' : 'bg-amber-100 text-[#6b5ce7]'
                    }`}
                  >
                    102
                  </motion.span>
                )}
              </div>
            </div>
          </div>

          {/* 6-Zone Position Selector */}
          <div className="sm:col-span-6 space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-500">
              Active Folio Zone
            </div>
            <div className="grid grid-cols-2 gap-2">
              {ALIGN_ZONES.map((z) => {
                const active = z === zone;
                return (
                  <button
                    key={z}
                    type="button"
                    onClick={() => {
                      setZone(z);
                      toggleLock(true);
                    }}
                    className={`rounded-lg px-2.5 py-2 text-[11px] font-semibold transition-all cursor-pointer text-center ${
                      active
                        ? 'bg-[#7565f5] text-white shadow-sm'
                        : 'bg-white border border-neutral-200/90 text-neutral-700 hover:border-[#8b7df8]'
                    }`}
                  >
                    {z}
                  </button>
                );
              })}
            </div>
            <div className="rounded-lg bg-white border border-neutral-200/90 px-3 py-2 flex items-center justify-between text-[11px]">
              <span className="text-neutral-500">Baseline Status</span>
              <span className={`font-mono-code font-bold ${locked ? 'text-[#7565f5]' : 'text-[#7565f5]'}`}>
                {locked ? `Locked (${zone})` : 'Shifted Input'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const BorderDemo: React.FC = () => {
  const [topMm, setTopMm] = useState(10);
  const [bottomMm, setBottomMm] = useState(10);
  const [leftMm, setLeftMm] = useState(14);
  const [rightMm, setRightMm] = useState(10);

  return (
    <div className="h-full flex flex-col space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          Millimeter Margin Preview
        </span>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setTopMm(12);
            setBottomMm(12);
            setLeftMm(18);
            setRightMm(10);
          }}
          className="rounded-lg bg-[#f4f3ff] px-3 py-1 text-xs font-semibold text-[#7565f5] cursor-pointer"
        >
          Spine Gutter Preset
        </motion.button>
      </div>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-2xl border border-neutral-200/90 bg-[#f4f4f7]/80 p-4 sm:p-5">
        <div className="sm:col-span-6 flex flex-col items-center space-y-2">
          <div className="relative h-54 w-40 rounded-lg bg-white border border-slate-300 dark:border-slate-600 overflow-hidden shadow">
            <div className="absolute inset-0 px-6 py-5 flex flex-col justify-center font-serif text-[6.5px] leading-[1.35] text-neutral-700 space-y-1.5">
              <div className="text-center font-bold text-[7.5px] uppercase text-[#141416]">
                Chapter II
              </div>
              <p>
                Balanced margins keep every printed paragraph safely inside trim edges and binding gutters.
              </p>
              <p>
                Every edge adjusts cleanly in millimeters.
              </p>
            </div>
            <motion.div
              animate={{ height: topMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute top-0 inset-x-0 bg-white border-b border-dashed border-[#7565f5]"
            />
            <motion.div
              animate={{ height: bottomMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute bottom-0 inset-x-0 bg-white border-t border-dashed border-[#7565f5]"
            />
            <motion.div
              animate={{ width: leftMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute inset-y-0 left-0 bg-white border-r border-dashed border-[#7565f5]"
            />
            <motion.div
              animate={{ width: rightMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute inset-y-0 right-0 bg-white border-l border-dashed border-[#7565f5]"
            />
          </div>
          <span className="font-mono-code text-[11px] font-semibold text-[#7565f5] dark:text-[#7565f5]">
            book_border.pdf
          </span>
        </div>

        <div className="sm:col-span-6 space-y-3">
          {[
            { label: 'Top Margin', val: topMm, set: setTopMm },
            { label: 'Bottom Margin', val: bottomMm, set: setBottomMm },
            { label: 'Left (Gutter)', val: leftMm, set: setLeftMm },
            { label: 'Right Margin', val: rightMm, set: setRightMm },
          ].map((ctrl) => (
            <div key={ctrl.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-neutral-700 dark:text-slate-200">{ctrl.label}</span>
                <span className="font-mono-code font-bold text-[#7565f5] dark:text-[#7565f5]">
                  {ctrl.val} mm
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="w-full accent-[#7565f5] h-1.5 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const ConvertDemo: React.FC = () => {
  const [mode, setMode] = useState<'BITMAP' | 'GRAY' | 'RGB' | 'CMYK'>('GRAY');
  const [dpi, setDpi] = useState<300 | 600 | 1200>(600);

  const modeDesc = {
    BITMAP: '1-Bit B&W Book Ink',
    GRAY: 'Grayscale Halftones',
    RGB: 'RGB Digital Proofs',
    CMYK: 'CMYK Print Presses',
  }[mode];

  const sharpnessPct = dpi === 300 ? 68 : dpi === 600 ? 92 : 100;

  return (
    <div className="h-full flex flex-col space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          Target DPI &amp; Color Mode
        </span>
        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-neutral-200/90">
          {([300, 600, 1200] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setDpi(val)}
              className={`rounded-lg px-2.5 py-1 font-mono-code text-xs font-semibold cursor-pointer transition-colors ${
                dpi === val ? 'bg-[#7565f5] text-white' : 'text-neutral-500'
              }`}
            >
              {val} DPI
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between rounded-2xl border border-neutral-200/90 bg-[#f4f4f7]/80 p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(['BITMAP', 'GRAY', 'RGB', 'CMYK'] as const).map((m) => (
            <motion.button
              key={m}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setMode(m)}
              className={`rounded-xl border p-3 text-left text-xs transition-all cursor-pointer ${
                mode === m
                  ? 'border-[#7565f5] bg-[#7565f5] text-white font-bold shadow-md shadow-[#7565f5]/20'
                  : 'border-neutral-200/90 dark:border-slate-700 bg-white dark:bg-[#0e1424] text-neutral-700 dark:text-slate-200'
              }`}
            >
              <div>{m === 'BITMAP' ? '1-Bit B&W' : m}</div>
              <div className="font-mono-code text-[10px] opacity-80 mt-0.5">{dpi} DPI</div>
            </motion.button>
          ))}
        </div>

        {/* Animated Print Sharpness Gauge */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] font-semibold text-neutral-500 dark:text-slate-400">
            <span>Print Edge Sharpness</span>
            <span className="font-mono-code text-[#7565f5] dark:text-[#7565f5]">
              {dpi} DPI ({sharpnessPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              animate={{ width: `${sharpnessPct}%` }}
              transition={SPRING_TACTILE}
              className="h-full rounded-full bg-gradient-to-r from-[#6c7df7] to-[#8f6bf8]"
            />
          </div>
        </div>

        <div className="rounded-xl border border-neutral-200/90 dark:border-slate-700 bg-white dark:bg-[#0e1424] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase text-[#7565f5] dark:text-[#7565f5]">
              Output Format
            </span>
            <p className="text-sm font-semibold text-[#141416] dark:text-white mt-0.5">
              {modeDesc}
            </p>
          </div>
          <span className="rounded-lg bg-[#f4f3ff] dark:bg-emerald-950/70 px-3 py-1 font-mono-code text-xs font-semibold text-[#6b5ce7] dark:text-[#7565f5] shrink-0">
            book_{dpi}DPI.pdf
          </span>
        </div>
      </div>
    </div>
  );
};

const CropDemo: React.FC = () => {
  const [stage, setStage] = useState<'raw' | 'edges' | 'cropped'>('cropped');
  const [sweepKey, setSweepKey] = useState(0);

  const selectStage = (s: 'raw' | 'edges' | 'cropped') => {
    setStage(s);
    setSweepKey((k) => k + 1);
  };

  const showEdges = stage === 'raw';
  const showDust = stage === 'raw' || stage === 'edges';
  const isCropped = stage === 'cropped';

  return (
    <div className="h-full flex flex-col space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          Edge Line &amp; Dust Cleanup
        </span>
        <div className="flex flex-wrap items-center rounded-xl bg-slate-100 p-1 border border-neutral-200/90 gap-1 w-full sm:w-auto justify-center">
          {[
            { id: 'raw', label: '1. Raw Scan' },
            { id: 'edges', label: '2. Clean Edges' },
            { id: 'cropped', label: '3. Cropped' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => selectStage(btn.id as 'raw' | 'edges' | 'cropped')}
              className={`flex-1 sm:flex-none rounded-lg px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                stage === btn.id ? 'bg-[#7565f5] text-white' : 'text-neutral-500'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex-1 rounded-2xl border border-neutral-200/90 bg-[#f4f4f7]/80 p-4 sm:p-5 flex flex-col items-center justify-between gap-4 overflow-hidden">
        <div className="flex-1 w-full flex items-center justify-center py-1">
          <motion.div
            initial={{ width: 204, height: 228 }}
            animate={{ width: isCropped ? 204 : 244, height: isCropped ? 228 : 240 }}
            transition={SPRING_TACTILE}
            className="shrink-0 relative rounded-xl bg-white border border-slate-300 shadow-md p-5 flex flex-col justify-center overflow-hidden"
          >
            {/* Animated Crop Laser Pass */}
            <motion.div
              key={sweepKey}
              initial={{ left: '0%', opacity: sweepKey > 0 ? 0.95 : 0 }}
              animate={{ left: '100%', opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#f4f3ff]0 shadow-[0_0_12px_#7565f5] z-20"
            />

            <AnimatePresence>
              {showEdges && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  <div className="absolute inset-y-0 left-0 w-2 bg-rose-500/75" />
                  <div className="absolute inset-y-2 right-0.5 w-1 bg-rose-500/70" />
                  <div className="absolute top-0.5 inset-x-2 h-1 bg-rose-500/70" />
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {showDust && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0"
                >
                  <span className="absolute top-4 right-5 h-2 w-2 rounded-full bg-amber-500" />
                  <span className="absolute bottom-4 left-5 h-1.5 w-1.5 rounded-full bg-amber-500" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="border-2 border-dashed border-[#7565f5]/60 rounded-lg p-3.5 space-y-2 font-serif text-[8.5px] leading-[1.42] text-neutral-700">
              <div className="text-center font-bold text-[9.5px] uppercase text-[#141416]">
                Chapter III
              </div>
              <p>
                Clean print margins begin by removing dark binding lines and tiny dust specks around the real text area.
              </p>
              <p>Every letter stays sharp at 600 DPI.</p>
            </div>
          </motion.div>
        </div>

        <div className="w-full flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white border border-neutral-200/90 px-3.5 py-2 text-xs">
          <span className="text-neutral-500 font-medium">
            {isCropped ? '4-Side Edges & Dust Removed' : showEdges ? 'Dark Scanner Lines Detected' : 'Edge Lines Removed, Clearing Dust'}
          </span>
          <span className="rounded-lg bg-[#7565f5] px-3 py-1 font-mono-code text-[11px] font-semibold text-white">
            {isCropped ? 'book_cropped.pdf' : 'Cleaning Scan Artifacts'}
          </span>
        </div>
      </div>
    </div>
  );
};

const ResizeDemo: React.FC = () => {
  const [selectedId, setSelectedId] = useState('1');
  const activeTpl = BOOK_TEMPLATES.find((t) => t.id === selectedId) ?? BOOK_TEMPLATES[0];

  return (
    <div className="h-full flex flex-col space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">
          Select Dimensions Template
        </span>
        <span className="rounded-lg bg-[#f4f3ff] px-2.5 py-1 font-mono-code text-xs font-semibold text-[#7565f5]">
          book_{activeTpl.widthMm}x{activeTpl.heightMm}.pdf
        </span>
      </div>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-2xl border border-neutral-200/90 bg-[#f4f4f7]/80 p-4 sm:p-5">
        <div className="order-2 sm:order-1 sm:col-span-6 grid grid-cols-2 gap-2.5">
          {BOOK_TEMPLATES.map((tpl) => {
            const active = tpl.id === selectedId;
            return (
              <motion.button
                key={tpl.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelectedId(tpl.id)}
                className={`relative rounded-xl p-3 text-center transition-all cursor-pointer ${
                  active
                    ? 'border-2 border-[#7565f5] bg-[#f4f3ff]/80 dark:bg-emerald-950/60 shadow-sm'
                    : 'border border-neutral-200/90 dark:border-slate-700 bg-white dark:bg-[#0e1424] hover:border-[#8b7df8]'
                }`}
              >
                {active && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_TACTILE}
                    className="absolute top-1.5 right-1.5 w-4 h-4 bg-[#7565f5] text-white rounded-full flex items-center justify-center text-[10px] font-bold"
                  >
                    <Check className="h-2.5 w-2.5" />
                  </motion.span>
                )}
                <div className="text-xs font-bold text-[#141416] dark:text-white">
                  {tpl.aspectLabel}
                </div>
                <div className="text-[10px] text-neutral-500 dark:text-slate-400 mt-0.5">
                  {tpl.name}
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="order-1 sm:order-2 sm:col-span-6 flex flex-col items-center justify-center py-2">
          <motion.div
            layout
            initial={{ width: 107, height: 151 }}
            animate={{ width: activeTpl.widthMm * 0.72, height: activeTpl.heightMm * 0.72 }}
            transition={SPRING_TACTILE}
            className="shrink-0 relative rounded-lg bg-white border-2 border-[#7565f5] shadow-lg flex flex-col items-center justify-center p-2.5"
          >
            <div className="w-[82%] flex-1 border border-dashed border-[#8b7df8] p-2 flex flex-col justify-center space-y-1 font-serif text-[6.5px] leading-[1.3] text-neutral-700 overflow-hidden">
              <div className="text-center font-bold text-[7.5px] uppercase text-[#141416]">
                Book Trim
              </div>
              <p>
                Pages sit centered inside exact publishing trim dimensions with zero distortion.
              </p>
            </div>
            <span className="mt-1 font-mono-code text-[9px] font-bold text-[#7565f5] leading-none">
              {activeTpl.code}
            </span>
          </motion.div>
          <p className="mt-2.5 text-xs text-neutral-500 dark:text-slate-400 text-center">
            {activeTpl.useCase}
          </p>
        </div>
      </div>
    </div>
  );
};

export const InteractiveStudioSection: React.FC<InteractiveStudioSectionProps> = ({
  activeId,
  onSelectTool,
}) => {
  const [autoTour, setAutoTour] = useState(false);
  const activeTool = SUITE_TOOLS.find((t) => t.id === activeId) ?? SUITE_TOOLS[0];

  useEffect(() => {
    if (!autoTour) return;
    const timer = window.setInterval(() => {
      const idx = SUITE_TOOLS.findIndex((t) => t.id === activeId);
      const next = SUITE_TOOLS[(idx + 1) % SUITE_TOOLS.length];
      onSelectTool(next.id);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [autoTour, activeId, onSelectTool]);

  const handleManualSelect = (id: ToolId) => {
    setAutoTour(false);
    onSelectTool(id);
  };

  return (
    <section
      id="studio"
      className="py-12 sm:py-18 lg:py-20 bg-white border-y border-neutral-200/90"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-7 sm:space-y-9">
        <Reveal className="max-w-2xl mx-auto text-center space-y-2">
          <span className="inline-block rounded-full bg-[#f4f3ff] px-3.5 py-1 text-xs font-bold text-[#7565f5] uppercase tracking-wider">
            Interactive Studio
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141416] tracking-tight">
            Test Every Tool &amp; Output Live
          </h2>
          <p className="text-sm sm:text-base text-neutral-600">
            Select any tool tab below to preview live output.
          </p>
        </Reveal>

        {/* Pill Tabs + Auto-Tour Trigger (Tidy 2x3 Mobile Grid, Centered Row Desktop) */}
        <div
          className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-2 max-w-md sm:max-w-none mx-auto"
          role="tablist"
          aria-label="POD Text Suite Tools"
        >
          {SUITE_TOOLS.map((tool) => {
            const selected = tool.id === activeId;
            return (
              <button
                key={tool.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleManualSelect(tool.id)}
                className={`relative rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-center transition-colors cursor-pointer ${
                  selected
                    ? 'text-white'
                    : 'text-neutral-600 bg-neutral-100/80 sm:bg-transparent hover:bg-slate-100'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="pod-tool-pill"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 rounded-xl bg-[#7565f5] shadow-md shadow-[#7565f5]/25"
                  />
                )}
                <span className="relative z-10">{tool.shortTitle}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setAutoTour((v) => !v)}
            className={`inline-flex items-center justify-center space-x-1.5 rounded-xl border px-3 sm:px-3.5 py-2 text-xs font-bold transition-colors cursor-pointer ${
              autoTour
                ? 'border-[#7565f5] bg-[#f4f3ff] text-[#6b5ce7]'
                : 'border-neutral-200/90 bg-[#f4f4f7] text-neutral-600 hover:border-[#8b7df8]'
            }`}
          >
            {autoTour ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoTour ? 'Pause Tour' : 'Auto Tour'}</span>
          </button>
        </div>

        {/* Main Tool Workbench (Mobile Image-First, Equal-Height Desktop) */}
        <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-neutral-200/90 shadow-sm p-4 sm:p-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EASE_POD }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
            >
              <div className="order-2 lg:order-1 lg:col-span-5 space-y-4">
                <div className="space-y-1.5">
                  <span className="inline-block rounded-lg bg-[#f4f3ff] px-2.5 py-1 text-[11px] font-bold text-[#7565f5]">
                    {activeTool.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#141416]">
                    {activeTool.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {activeTool.description}
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200/90 bg-[#f4f4f7]/70 p-3.5 space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-full bg-[#eae7ff] text-[#6b5ce7] text-[11px] font-bold flex items-center justify-center">
                      1
                    </span>
                    <span className="text-xs font-bold text-[#1c1c20] uppercase tracking-wider">
                      Input PDF
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-600 pl-7">
                    {activeTool.inputSummary}
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200 bg-[#f4f3ff] p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2">
                      <span className="w-5 h-5 rounded-full bg-[#7565f5] text-white text-[11px] font-bold flex items-center justify-center">
                        2
                      </span>
                      <span className="text-xs font-bold text-[#141416] uppercase tracking-wider">
                        Saved Output
                      </span>
                    </div>
                    <span className="font-mono-code text-xs font-bold text-[#7565f5]">
                      {activeTool.outputFile}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 pl-7">
                    {activeTool.outputSummary}
                  </p>
                </div>

                <ul className="space-y-1.5 pt-0.5">
                  {activeTool.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center space-x-2 text-xs sm:text-sm text-neutral-600"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col">
                {activeTool.id === 'align' && <AlignDemo />}
                {activeTool.id === 'border' && <BorderDemo />}
                {activeTool.id === 'convert' && <ConvertDemo />}
                {activeTool.id === 'crop' && <CropDemo />}
                {activeTool.id === 'resize' && <ResizeDemo />}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
