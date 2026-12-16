import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Pause, Play, RotateCcw, Zap } from 'lucide-react';
import { BOOK_TEMPLATES, SAMPLE_OUTPUT_FEED } from '../data/suiteData';
import { CountUpNumber, Reveal, SPRING_TACTILE } from './MotionPrimitives';
import { PodBrandMark } from './PodBrandMark';

const STEPPER_STEPS = ['Uploading', 'Initializing', 'Processing', 'Completed'];

export const ProcessingAndTrimsSection: React.FC = () => {
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(100);
  const timerRef = useRef<number | null>(null);

  const totalPages = 398;
  const processedPages = Math.round((progress / 100) * totalPages);
  const remainingPages = totalPages - processedPages;
  const elapsedSec = Math.round((progress / 100) * 135);
  const mins = String(Math.floor(elapsedSec / 60)).padStart(2, '0');
  const secs = String(elapsedSec % 60).padStart(2, '0');
  const activeStep = progress < 15 ? 0 : progress < 40 ? 1 : progress < 100 ? 2 : 3;

  // Interactive Book Trim & Time Estimator
  const [selectedTrimId, setSelectedTrimId] = useState('1');
  const selectedTrim = BOOK_TEMPLATES.find((t) => t.id === selectedTrimId) ?? BOOK_TEMPLATES[0];
  const [pages, setPages] = useState(398);
  const estimatedMins = Math.max(0.2, (pages / 398) * 2.25);

  useEffect(() => {
    if (!running) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setRunning(false);
          return 100;
        }
        return Math.min(100, prev + 2.5);
      });
    }, 85);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [running]);

  const startDemo = () => {
    if (progress >= 100) setProgress(4);
    setRunning(true);
  };

  return (
    <>
      {/* 1. POD Text Suite Donut Processing Monitor (#processing) */}
      <section id="processing" className="py-14 sm:py-24 lg:py-28 bg-slate-50 dark:bg-[#080c16]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-10">
          <Reveal className="max-w-2xl mx-auto text-center space-y-2.5 sm:space-y-3">
            <span className="inline-block rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-3.5 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-300 uppercase tracking-wider">
              Live Progress Telemetry
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              <CountUpNumber value={398} /> Pages Ready in <CountUpNumber value={2.25} decimals={2} suffix=" Mins" />
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Monitor every page with real-time Processing Status, Pause/Stop controls, and Donut progress feedback.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Reveal className="lg:col-span-8 bg-white dark:bg-[#0e1424] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-5 sm:p-8 space-y-6 sm:space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="relative w-24 h-24 flex items-center justify-center shrink-0 mx-auto sm:mx-0">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-slate-100 dark:text-slate-800"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <motion.path
                      animate={{ pathLength: progress / 100 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="text-indigo-600"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <span className="absolute text-base font-bold font-mono-code text-indigo-700 dark:text-indigo-300">
                    {Math.round(progress)}%
                  </span>
                </div>

                <div className="flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {progress >= 100 ? 'Print-Ready PDF Completed' : 'Processing Document...'}
                    </h3>
                    <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      600 DPI Output
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono-code">
                    {running
                      ? 'Optimizing pages and locking output dimensions...'
                      : 'Saved cleanly to outputs/book_600DPI.pdf'}
                  </p>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-200 dark:border-slate-700">
                    <motion.div
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.2, ease: 'easeOut' }}
                      className="bg-gradient-to-r from-indigo-600 to-purple-500 h-3 rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-400 max-w-2xl mx-auto">
                  {STEPPER_STEPS.map((label, idx) => {
                    const done = progress >= 100 || idx < activeStep;
                    const active = running && idx === activeStep;
                    return (
                      <React.Fragment key={label}>
                        <div
                          className={`flex flex-col items-center space-y-1.5 ${
                            done || active ? 'text-indigo-600 dark:text-indigo-300 font-bold' : ''
                          }`}
                        >
                          <motion.span
                            animate={active ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                            transition={active ? { duration: 1.2, repeat: Infinity } : undefined}
                            className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] ${
                              done
                                ? 'bg-indigo-600 text-white'
                                : active
                                  ? 'bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-200 ring-2 ring-indigo-500'
                                  : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                            }`}
                          >
                            {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                          </motion.span>
                          <span className="text-[10px] sm:text-[11px]">{label}</span>
                        </div>
                        {idx < STEPPER_STEPS.length - 1 && (
                          <div
                            className={`flex-1 h-0.5 mx-1 sm:mx-2 transition-colors duration-300 ${
                              done ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-800'
                            }`}
                          />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl bg-slate-50 dark:bg-[#131b2e] border border-slate-200 dark:border-slate-700 p-4 space-y-2 text-xs font-mono-code text-slate-700 dark:text-slate-300">
                {progress === 0 ? (
                  <p className="text-center text-slate-400 py-3">
                    Press &ldquo;Run 398-Page Demo&rdquo; on the right to preview live step output.
                  </p>
                ) : (
                  SAMPLE_OUTPUT_FEED.slice(
                    0,
                    Math.max(2, Math.ceil((progress / 100) * SAMPLE_OUTPUT_FEED.length))
                  ).map((line) => (
                    <motion.div
                      key={line}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="break-words sm:truncate leading-relaxed"
                    >
                      &gt; {line}
                    </motion.div>
                  ))
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 space-y-6">
              <div className="bg-white dark:bg-[#0e1424] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <h4 className="text-xs font-bold text-slate-500 dark:text-indigo-300 uppercase tracking-wider">
                  Processing Controls
                </h4>
                <div className="space-y-2.5">
                  {running ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setRunning(false)}
                      className="w-full bg-amber-500 hover:bg-amber-600 text-white font-semibold py-3 px-5 rounded-xl shadow-sm transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
                    >
                      <Pause className="h-4 w-4" />
                      <span>Pause Processing</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={startDemo}
                      className="btn-shimmer w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-5 rounded-xl shadow-md shadow-indigo-600/20 transition-all flex items-center justify-center space-x-2 text-sm cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-white" />
                      <span>{progress > 0 && progress < 100 ? 'Resume Run' : 'Run 398-Page Demo'}</span>
                    </motion.button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setRunning(false);
                      setProgress(0);
                    }}
                    className="w-full bg-slate-100 hover:bg-slate-200 dark:bg-[#131b2e] dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset Tool</span>
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-[#0e1424] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs font-bold text-indigo-600 dark:text-indigo-300">
                    <Zap className="h-4 w-4" />
                    <span>Processing Status</span>
                  </div>
                  <span className="text-xl font-bold font-mono-code text-indigo-600 dark:text-indigo-300">
                    {Math.round(progress)}%
                  </span>
                </div>

                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.2 }}
                    className="bg-indigo-600 h-2 rounded-full"
                  />
                </div>

                <div className="space-y-2 text-xs divide-y divide-slate-100 dark:divide-slate-800 pt-1">
                  <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
                    <span>Total Pages</span>
                    <span className="font-bold font-mono-code text-slate-900 dark:text-white">398</span>
                  </div>
                  <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
                    <span>Processed</span>
                    <span className="font-bold font-mono-code text-slate-900 dark:text-white">{processedPages}</span>
                  </div>
                  <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
                    <span>Remaining</span>
                    <span className="font-bold font-mono-code text-slate-900 dark:text-white">{remainingPages}</span>
                  </div>
                  <div className="flex justify-between py-2 text-slate-600 dark:text-slate-400">
                    <span>Elapsed Time</span>
                    <span className="font-bold font-mono-code text-slate-900 dark:text-white">
                      00:{mins}:{secs}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2. Interactive Book Trim Cards + Time Estimator (#trims) */}
      <section id="trims" className="py-14 sm:py-24 lg:py-28 bg-white dark:bg-[#0e1424]/55 border-t border-slate-200 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="inline-block rounded-full bg-indigo-50 dark:bg-indigo-950/70 px-3.5 py-1 text-xs font-bold text-indigo-600 dark:text-indigo-300 uppercase tracking-wider">
                  Publishing Standards
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  6 Ready-to-Print Book Trim Templates
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Click any format below to preview its output size alongside the book time estimator.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {BOOK_TEMPLATES.map((tpl) => {
                  const active = tpl.id === selectedTrimId;
                  return (
                    <motion.button
                      key={tpl.id}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedTrimId(tpl.id)}
                      className={`relative rounded-2xl p-4 text-center space-y-1 transition-colors cursor-pointer ${
                        active
                          ? 'border-2 border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/60 shadow-sm'
                          : 'border border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-[#131b2e] hover:border-indigo-400'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {tpl.aspectLabel}
                      </div>
                      <div className="text-xs font-semibold text-indigo-600 dark:text-indigo-300">
                        {tpl.name}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        {tpl.useCase}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0e1424] p-5 sm:p-7 space-y-5 sm:space-y-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center space-x-3">
                    <PodBrandMark className="h-12 w-12 shrink-0" />
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        Book Time Estimator
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Selected Trim: <strong className="text-indigo-600 dark:text-indigo-300">{selectedTrim.aspectLabel} ({selectedTrim.code})</strong>
                      </p>
                    </div>
                  </div>
                  <motion.span
                    key={pages}
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    transition={SPRING_TACTILE}
                    className="rounded-xl bg-indigo-600 px-3 py-1 font-mono-code text-xs font-bold text-white"
                  >
                    {pages} Pages
                  </motion.span>
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    min={50}
                    max={1000}
                    step={10}
                    value={pages}
                    aria-label="Manuscript page count"
                    onChange={(e) => setPages(Number(e.target.value))}
                    className="w-full accent-indigo-600 h-2 cursor-pointer"
                  />
                  <div className="flex justify-between font-mono-code text-[10px] text-slate-400">
                    <span>50 pages</span>
                    <span>398 pages</span>
                    <span>1,000 pages</span>
                  </div>
                </div>

                <div className="rounded-xl bg-white dark:bg-[#131b2e] border border-slate-200 dark:border-slate-700 p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-slate-300">
                    <Clock className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Estimated Processing:</span>
                  </div>
                  <span className="font-mono-code text-xl font-bold text-indigo-600 dark:text-indigo-300">
                    {estimatedMins.toFixed(2)} mins
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};
