import React from 'react';
import { motion } from 'framer-motion';
import {
  AlignCenter,
  ArrowRight,
  Crop,
  Maximize2,
  RefreshCw,
  SquareDashed,
  Zap,
} from 'lucide-react';
import { SUITE_TOOLS, type ToolId } from '../data/suiteData';
import { Reveal, SpotlightCard, SPRING_TACTILE } from './MotionPrimitives';

interface ToolsDashboardSectionProps {
  onSelectTool: (id: ToolId) => void;
}

const TOOL_ICONS: Record<ToolId, React.ReactNode> = {
  align: <AlignCenter className="h-5 w-5" />,
  crop: <Crop className="h-5 w-5" />,
  border: <SquareDashed className="h-5 w-5" />,
  convert: <RefreshCw className="h-5 w-5" />,
  resize: <Maximize2 className="h-5 w-5" />,
};

export const ToolsDashboardSection: React.FC<ToolsDashboardSectionProps> = ({
  onSelectTool,
}) => {
  return (
    <section id="tools" className="py-14 sm:py-24 lg:py-28 bg-slate-50 dark:bg-[#080c16]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-12">
        {/* POD PDF Editor Suite Hero Ribbon */}
        <Reveal className="relative overflow-hidden rounded-2xl bg-[#473dd3] text-white p-6 sm:p-9 shadow-lg shadow-indigo-600/20 flex items-center justify-between">
          <div className="relative z-10 max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Welcome to POD PDF Editor Suite
            </h2>
            <p className="text-sm sm:text-base text-indigo-100/90 leading-relaxed font-normal">
              Optimize and format PDF books and documents for print-on-demand services—pick any of the 5 built-in tools below to preview its output.
            </p>
          </div>

          <div className="relative z-10 hidden md:flex items-center justify-center shrink-0 ml-8 pr-4 group">
            <motion.div
              animate={{ rotate: [12, 15, 12] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute rounded-xl w-28 h-32 bg-white/60 border border-white/40 backdrop-blur-md shadow-md transform translate-x-3 -translate-y-1.5"
            />
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative rounded-xl w-28 h-32 bg-white text-slate-800 shadow-xl flex flex-col justify-end p-3.5 border border-indigo-100/50"
            >
              <div className="absolute top-0 right-0 w-4 h-4 bg-slate-100 border-b border-l border-slate-200 rounded-bl-lg" />
              <div className="absolute -left-3 top-3.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-indigo-700 text-white text-[9px] font-black px-2 py-0.5 rounded-md shadow-md uppercase border border-purple-400/40">
                PDF
              </div>
              <div className="space-y-1 font-serif text-[6px] leading-[1.35] text-slate-600">
                <div className="font-bold text-slate-800 tracking-wide">PRINT READY</div>
                <p>Clean margins &amp; 600 DPI book layout.</p>
              </div>
            </motion.div>
          </div>
        </Reveal>

        {/* 5 Tool Cards + Batch Card with Interactive Radial Spotlight */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUITE_TOOLS.map((tool, idx) => (
            <Reveal key={tool.id} delay={idx * 0.05}>
              <SpotlightCard className="h-full bg-white dark:bg-[#0e1424] rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-sm hover:shadow-lg transition-colors">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: -4 }}
                      transition={SPRING_TACTILE}
                      className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center"
                    >
                      {TOOL_ICONS[tool.id]}
                    </motion.div>
                    <span className="rounded-lg bg-slate-100 dark:bg-[#131b2e] px-2.5 py-1 font-mono-code text-[11px] font-medium text-slate-600 dark:text-indigo-300">
                      {tool.outputFile}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="pt-5">
                  <a
                    href="#studio"
                    onClick={() => onSelectTool(tool.id)}
                    className="group/btn inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-300 bg-indigo-50/80 dark:bg-indigo-950/70 hover:bg-indigo-100 dark:hover:bg-indigo-900 border border-indigo-100 dark:border-indigo-800 px-4 py-2 rounded-xl transition-colors w-fit"
                  >
                    <span>Preview Output</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}

          {/* 6th Card */}
          <Reveal delay={0.25}>
            <SpotlightCard className="h-full bg-white dark:bg-[#0e1424] rounded-2xl p-6 sm:p-7 border border-slate-200 dark:border-slate-800 hover:border-indigo-500 dark:hover:border-indigo-500 shadow-sm hover:shadow-lg transition-colors">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -4 }}
                    transition={SPRING_TACTILE}
                    className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center"
                  >
                    <Zap className="h-5 w-5" />
                  </motion.div>
                  <span className="rounded-lg bg-emerald-50 dark:bg-emerald-950/70 px-2.5 py-1 font-mono-code text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    398p / 2.25m
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Fast Book Processing
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  Monitor live page progress with Pause, Stop, and Reset controls until every page completes cleanly.
                </p>
              </div>

              <div className="pt-5">
                <a
                  href="#processing"
                  className="group/btn inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/70 hover:bg-emerald-100 border border-emerald-200 dark:border-emerald-800 px-4 py-2 rounded-xl transition-colors w-fit"
                >
                  <span>Watch Status Monitor</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </a>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
