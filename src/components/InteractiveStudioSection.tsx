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
const AlignDemo: React.FC = () => {
  const [locked, setLocked] = useState(true);
  const [scanTrigger, setScanTrigger] = useState(0);

  const toggleLock = (next: boolean) => {
    setLocked(next);
    if (next) setScanTrigger((c) => c + 1);
  };

  const pages = [
    {
      id: 'p001',
      rawX: -14,
      rawY: -10,
      num: '101',
      heading: 'CHAPTER I',
      text: 'Careful typography guides the reader smoothly down every column with balanced margins.',
    },
    {
      id: 'p002',
      rawX: 16,
      rawY: 8,
      num: '102',
      heading: 'PAGE LAYOUT',
      text: 'Even when footnotes appear near the bottom edge, body text stays completely untouched.',
      footnote: '1. Press Edition, 1998.',
    },
    {
      id: 'p003',
      rawX: -8,
      rawY: -14,
      num: '103',
      heading: 'FOLIO LOCK',
      text: 'Consistent baseline alignment keeps page numbers sharp across the entire book.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          6-Zone Page Number Alignment
        </span>
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#131b2e] p-1 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => toggleLock(false)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              !locked ? 'bg-white dark:bg-[#0e1424] text-amber-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            Raw Scattered
          </button>
          <button
            type="button"
            onClick={() => toggleLock(true)}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              locked ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500'
            }`}
          >
            Aligned Output
          </button>
        </div>
      </div>

      <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131b2e] p-5 space-y-3 overflow-hidden">
        {/* Animated horizontal alignment laser sweep on activation */}
        <motion.div
          key={scanTrigger}
          initial={{ top: '0%', opacity: scanTrigger > 0 ? 0.9 : 0 }}
          animate={{ top: '100%', opacity: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_12px_#6366f1] z-20"
        />

        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-3">
          {pages.map((pg, idx) => (
            <motion.div
              key={pg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="relative h-44 sm:h-52 rounded-xl bg-white dark:bg-[#0e1424] border border-slate-200 dark:border-slate-700 p-3 sm:p-3.5 flex flex-col justify-between overflow-hidden"
            >
              <div className="space-y-1.5 font-serif">
                <div className="text-[9px] font-bold tracking-wider text-slate-800 dark:text-slate-200 uppercase">
                  {pg.heading}
                </div>
                <p className="text-[10px] leading-[1.45] text-slate-600 dark:text-slate-300">
                  {pg.text}
                </p>
                {pg.footnote && (
                  <p className="pt-1 text-[9px] italic text-indigo-600 dark:text-indigo-300 border-t border-slate-100 dark:border-slate-800">
                    {pg.footnote}
                  </p>
                )}
              </div>

              <div className="relative h-8 flex items-center justify-center border-t border-dashed border-slate-200 dark:border-slate-700">
                <motion.div
                  animate={{ opacity: locked ? 0.85 : 0.2 }}
                  className="pointer-events-none absolute inset-x-0 bottom-[6px] border-b border-dashed border-indigo-500 z-0"
                />
                <motion.div
                  animate={{
                    x: locked ? 0 : pg.rawX,
                    y: locked ? 0 : pg.rawY,
                    scale: locked ? [1, 1.08, 1] : 1,
                  }}
                  transition={SPRING_TACTILE}
                  className={`relative z-10 rounded-md px-2 py-0.5 font-mono-code text-xs font-bold ${
                    locked
                      ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-200'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {pg.num}
                </motion.div>
              </div>

              <div className="flex justify-between font-mono-code text-[10px] text-slate-400">
                <span>{pg.id}</span>
                <span className={locked ? 'text-emerald-500 font-semibold' : ''}>
                  {locked ? 'Locked' : 'Shifted'}
                </span>
              </div>
            </motion.div>
          ))}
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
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
          className="rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300 cursor-pointer"
        >
          Spine Gutter Preset
        </motion.button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131b2e] p-4 sm:p-5">
        <div className="sm:col-span-6 flex flex-col items-center space-y-2">
          <div className="relative h-54 w-40 rounded-lg bg-white border border-slate-300 dark:border-slate-600 overflow-hidden shadow">
            <div className="absolute inset-0 px-6 py-5 flex flex-col justify-center font-serif text-[6.5px] leading-[1.35] text-slate-700 space-y-1.5">
              <div className="text-center font-bold text-[7.5px] uppercase text-slate-900">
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
              className="absolute top-0 inset-x-0 bg-white border-b border-dashed border-indigo-500"
            />
            <motion.div
              animate={{ height: bottomMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute bottom-0 inset-x-0 bg-white border-t border-dashed border-indigo-500"
            />
            <motion.div
              animate={{ width: leftMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute inset-y-0 left-0 bg-white border-r border-dashed border-indigo-500"
            />
            <motion.div
              animate={{ width: rightMm * 1.4 }}
              transition={SPRING_TACTILE}
              className="absolute inset-y-0 right-0 bg-white border-l border-dashed border-indigo-500"
            />
          </div>
          <span className="font-mono-code text-[11px] font-semibold text-indigo-600 dark:text-indigo-300">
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
                <span className="font-medium text-slate-700 dark:text-slate-200">{ctrl.label}</span>
                <span className="font-mono-code font-bold text-indigo-600 dark:text-indigo-300">
                  {ctrl.val} mm
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                value={ctrl.val}
                onChange={(e) => ctrl.set(Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 cursor-pointer"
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
    BITMAP: '1-Bit Bitmap (Pure Black & White Book Ink)',
    GRAY: 'Grayscale (Clean Halftones & Illustrations)',
    RGB: 'RGB Color (Digital Books & Screen Proofs)',
    CMYK: 'CMYK Color (Offset Print Presses)',
  }[mode];

  const sharpnessPct = dpi === 300 ? 68 : dpi === 600 ? 92 : 100;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Target DPI &amp; Color Mode
        </span>
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-[#131b2e] p-1 border border-slate-200 dark:border-slate-700">
          {([300, 600, 1200] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setDpi(val)}
              className={`rounded-lg px-2.5 py-1 font-mono-code text-xs font-semibold cursor-pointer transition-colors ${
                dpi === val ? 'bg-indigo-600 text-white' : 'text-slate-500'
              }`}
            >
              {val} DPI
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131b2e] p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {(['BITMAP', 'GRAY', 'RGB', 'CMYK'] as const).map((m) => (
            <motion.button
              key={m}
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setMode(m)}
              className={`rounded-xl border p-3 text-left text-xs transition-all cursor-pointer ${
                mode === m
                  ? 'border-indigo-600 bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/20'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0e1424] text-slate-700 dark:text-slate-200'
              }`}
            >
              <div>{m === 'BITMAP' ? '1-Bit B&W' : m}</div>
              <div className="font-mono-code text-[10px] opacity-80 mt-0.5">{dpi} DPI</div>
            </motion.button>
          ))}
        </div>

        {/* Animated Print Sharpness Gauge */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span>Print Edge Sharpness</span>
            <span className="font-mono-code text-indigo-600 dark:text-indigo-300">
              {dpi} DPI ({sharpnessPct}%)
            </span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <motion.div
              animate={{ width: `${sharpnessPct}%` }}
              transition={SPRING_TACTILE}
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
            />
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0e1424] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase text-indigo-600 dark:text-indigo-300">
              Output Format
            </span>
            <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
              {modeDesc}
            </p>
          </div>
          <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/70 px-3 py-1 font-mono-code text-xs font-semibold text-emerald-700 dark:text-emerald-300 shrink-0">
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
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Edge Line &amp; Dust Cleanup
        </span>
        <div className="flex flex-wrap items-center rounded-xl bg-slate-100 dark:bg-[#131b2e] p-1 border border-slate-200 dark:border-slate-700 gap-1 w-full sm:w-auto justify-center">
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
                stage === btn.id ? 'bg-indigo-600 text-white' : 'text-slate-500'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131b2e] p-4 sm:p-5 flex flex-col items-center justify-center gap-3 overflow-hidden min-h-[272px]">
        <motion.div
          animate={{ width: isCropped ? 176 : 226, height: isCropped ? 204 : 220 }}
          transition={SPRING_TACTILE}
          className="relative rounded-xl bg-white dark:bg-[#0e1424] border border-slate-300 dark:border-slate-600 shadow-md p-4 flex flex-col justify-center overflow-hidden"
        >
          {/* Animated Crop Laser Pass */}
          <motion.div
            key={sweepKey}
            initial={{ left: '0%', opacity: sweepKey > 0 ? 0.95 : 0 }}
            animate={{ left: '100%', opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-[2px] bg-indigo-500 shadow-[0_0_12px_#6366f1] z-20"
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

          <div className="border-2 border-dashed border-indigo-500/60 rounded-lg p-2.5 space-y-1.5 font-serif text-[7px] leading-[1.35] text-slate-700 dark:text-slate-200">
            <div className="text-center font-bold text-[8px] uppercase text-slate-900 dark:text-white">
              Chapter III
            </div>
            <p>
              Clean print margins begin by removing dark binding lines and tiny dust specks around the real text area.
            </p>
            <p>Every letter stays sharp at 600 DPI.</p>
          </div>
        </motion.div>

        <div className="rounded-lg bg-indigo-600 px-3 py-1 font-mono-code text-[11px] font-semibold text-white">
          {isCropped ? 'book_cropped.pdf' : 'Cleaning Scan Artifacts'}
        </div>
      </div>
    </div>
  );
};

const ResizeDemo: React.FC = () => {
  const [selectedId, setSelectedId] = useState('1');
  const activeTpl = BOOK_TEMPLATES.find((t) => t.id === selectedId) ?? BOOK_TEMPLATES[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
          Select Dimensions Template
        </span>
        <span className="rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-1 font-mono-code text-xs font-semibold text-indigo-600 dark:text-indigo-300">
          book_{activeTpl.widthMm}x{activeTpl.heightMm}.pdf
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131b2e] p-4 sm:p-5">
        <div className="sm:col-span-6 grid grid-cols-2 gap-2.5">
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
                    ? 'border-2 border-indigo-600 bg-indigo-50/40 dark:bg-indigo-950/60 shadow-sm'
                    : 'border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0e1424] hover:border-indigo-400'
                }`}
              >
                {active && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_TACTILE}
                    className="absolute top-1.5 right-1.5 w-4 h-4 bg-indigo-600 text-white rounded-full flex items-center justify-center text-[10px] font-bold"
                  >
                    <Check className="h-2.5 w-2.5" />
                  </motion.span>
                )}
                <div className="text-xs font-bold text-slate-900 dark:text-white">
                  {tpl.aspectLabel}
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                  {tpl.name}
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="sm:col-span-6 flex flex-col items-center justify-center py-2">
          <motion.div
            layout
            animate={{ width: activeTpl.widthMm * 0.72, height: activeTpl.heightMm * 0.72 }}
            transition={SPRING_TACTILE}
            className="relative rounded-lg bg-white border-2 border-indigo-600 shadow-lg flex flex-col items-center justify-center p-2.5"
          >
            <div className="w-[82%] flex-1 border border-dashed border-indigo-400 p-2 flex flex-col justify-center space-y-1 font-serif text-[6.5px] leading-[1.3] text-slate-700 overflow-hidden">
              <div className="text-center font-bold text-[7.5px] uppercase text-slate-900">
                Book Trim
              </div>
              <p>
                Pages sit centered inside exact publishing trim dimensions with zero distortion.
              </p>
            </div>
            <span className="mt-1 font-mono-code text-[9px] font-bold text-indigo-600 leading-none">
              {activeTpl.code}
            </span>
          </motion.div>
          <p className="mt-2.5 text-xs text-slate-500 dark:text-slate-400 text-center">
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
      className="py-14 sm:py-24 lg:py-28 bg-white dark:bg-[#0e1424]/55 border-y border-slate-200 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-10">
        <Reveal className="max-w-2xl mx-auto text-center space-y-2.5 sm:space-y-3">
          <span className="inline-block rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-3.5 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-300 uppercase tracking-wider">
            Interactive Studio
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Test Every Tool &amp; Output Live
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Select any tool tab below or run Auto-Tour to preview every output live.
          </p>
        </Reveal>

        {/* Pill Tabs + Auto-Tour Trigger */}
        <div className="flex flex-wrap items-center justify-center gap-2" role="tablist" aria-label="POD Text Suite Tools">
          {SUITE_TOOLS.map((tool) => {
            const selected = tool.id === activeId;
            return (
              <button
                key={tool.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => handleManualSelect(tool.id)}
                className={`relative rounded-xl px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selected
                    ? 'text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="pod-tool-pill"
                    transition={SPRING_TACTILE}
                    className="absolute inset-0 rounded-xl bg-indigo-600 shadow-md shadow-indigo-600/25"
                  />
                )}
                <span className="relative z-10">{tool.shortTitle}</span>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setAutoTour((v) => !v)}
            className={`inline-flex items-center space-x-1.5 rounded-xl border px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs font-bold transition-colors cursor-pointer ${
              autoTour
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#131b2e] text-slate-600 dark:text-slate-300 hover:border-indigo-400'
            }`}
          >
            {autoTour ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoTour ? 'Pause Tour' : 'Auto Tour'}</span>
          </button>
        </div>

        {/* Main Tool Workbench */}
        <div className="bg-white dark:bg-[#0e1424] rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTool.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_POD }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <span className="inline-block rounded-lg bg-indigo-50 dark:bg-indigo-950/70 px-2.5 py-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-300">
                    {activeTool.badge}
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {activeTool.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {activeTool.description}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#131b2e] p-4 space-y-2">
                  <div className="flex items-center space-x-2.5">
                    <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 text-xs font-bold flex items-center justify-center">
                      1
                    </span>
                    <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                      Input PDF
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 pl-8">
                    {activeTool.inputSummary}
                  </p>
                </div>

                <div className="rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/40 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2.5">
                      <span className="w-6 h-6 rounded-full bg-indigo-600 text-white text-xs font-bold flex items-center justify-center">
                        2
                      </span>
                      <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                        Saved Output
                      </span>
                    </div>
                    <span className="font-mono-code text-xs font-bold text-indigo-600 dark:text-indigo-300">
                      {activeTool.outputFile}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200 pl-8">
                    {activeTool.outputSummary}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {activeTool.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-center space-x-2.5 text-sm text-slate-600 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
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
