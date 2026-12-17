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
    <section id="tools" className="py-14 sm:py-20 bg-[#ececef]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-10">
        {/* Clean Centered Section Header (Warm Cream Parchment Theme) */}
        <Reveal className="max-w-2xl mx-auto text-center space-y-2.5">
          <span className="inline-block rounded-full bg-white border border-neutral-200 px-3.5 py-1 text-xs font-bold text-[#6b5ce7] uppercase tracking-wider">
            Core Modules
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141416] tracking-tight">
            POD PDF Editor Suite
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
            Pick any tool below to preview its output.
          </p>
        </Reveal>

        {/* 5 Tool Cards + Batch Card with Interactive Warm Glow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SUITE_TOOLS.map((tool, idx) => (
            <Reveal key={tool.id} delay={idx * 0.05}>
              <SpotlightCard className="h-full bg-white/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-neutral-200/90 hover:border-[#7565f5]/70 shadow-sm hover:shadow-lg hover:shadow-black/10 transition-all">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: -4 }}
                      transition={SPRING_TACTILE}
                      className="w-11 h-11 rounded-xl bg-[#f4f3ff] text-[#6b5ce7] group-hover:bg-[#7565f5] group-hover:text-white flex items-center justify-center transition-colors duration-300"
                    >
                      {TOOL_ICONS[tool.id]}
                    </motion.div>
                    <span className="rounded-lg bg-[#f4f3ff] px-2.5 py-1 font-mono-code text-[11px] font-medium text-neutral-600">
                      {tool.outputFile}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#141416]">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {tool.description}
                  </p>
                </div>

                <div className="pt-5">
                  <a
                    href="#studio"
                    onClick={() => onSelectTool(tool.id)}
                    className="group/btn inline-flex items-center space-x-1.5 text-xs font-bold text-[#6b5ce7] bg-[#f4f3ff] hover:bg-[#eceaff] border border-neutral-200 px-4 py-2 rounded-xl transition-colors w-fit"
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
            <SpotlightCard className="h-full bg-white/85 backdrop-blur-md rounded-2xl p-6 sm:p-7 border border-neutral-200/90 hover:border-[#7565f5]/70 shadow-sm hover:shadow-lg hover:shadow-black/10 transition-all">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: -4 }}
                    transition={SPRING_TACTILE}
                    className="w-11 h-11 rounded-xl bg-[#f4f3ff] text-[#7565f5] group-hover:bg-[#7565f5] group-hover:text-white flex items-center justify-center transition-colors duration-300"
                  >
                    <Zap className="h-5 w-5" />
                  </motion.div>
                  <span className="rounded-lg bg-[#f4f3ff] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[#6b5ce7]">
                    7-Core Parallel
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#141416]">
                  Fast Book Processing
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Track live progress with Pause, Stop, and Reset controls.
                </p>
              </div>

              <div className="pt-5">
                <a
                  href="#processing"
                  className="group/btn inline-flex items-center space-x-1.5 text-xs font-bold text-[#6b5ce7] bg-[#f4f3ff] hover:bg-[#eceaff] border border-neutral-200 px-4 py-2 rounded-xl transition-colors w-fit"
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
