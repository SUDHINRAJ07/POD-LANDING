import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, FileText, Gauge, Image, Server, ShieldCheck } from 'lucide-react';
import { TECH_ITEMS, type TechLayerId } from '../data/techStackData';
import { Reveal, SpotlightCard, SPRING_TACTILE } from './MotionPrimitives';

const TECH_ICONS: Record<TechLayerId, React.ReactNode> = {
  pymupdf: <FileText className="h-5 w-5" />,
  opencv: <Cpu className="h-5 w-5" />,
  pillow: <Image className="h-5 w-5" />,
  python: <Gauge className="h-5 w-5" />,
  fastapi: <Server className="h-5 w-5" />,
  packaging: <ShieldCheck className="h-5 w-5" />,
};

export const TechnologySection: React.FC = () => {
  return (
    <section
      id="technology"
      className="py-14 sm:py-20 bg-[#ececef] border-t border-neutral-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-8 sm:space-y-10">
        {/* Simple Centered Header */}
        <Reveal className="max-w-2xl mx-auto text-center space-y-2.5">
          <span className="inline-block rounded-full bg-white border border-neutral-200 px-3.5 py-1 text-xs font-bold text-[#6b5ce7] uppercase tracking-wider">
            Technology
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141416] tracking-tight">
            Built With Proven Tools
          </h2>
          <p className="text-sm sm:text-base text-neutral-600">
            The core technologies powering POD Text Suite offline on Windows.
          </p>
        </Reveal>

        {/* Clean 6-Card Technology Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {TECH_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.05}>
              <SpotlightCard className="h-full bg-white/85 backdrop-blur-md rounded-2xl p-6 border border-neutral-200/90 hover:border-[#7565f5]/70 shadow-sm hover:shadow-lg hover:shadow-black/10 transition-all">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <motion.div
                      whileHover={{ scale: 1.08, rotate: -4 }}
                      transition={SPRING_TACTILE}
                      className="w-11 h-11 rounded-xl bg-[#f4f3ff] text-[#6b5ce7] group-hover:bg-[#7565f5] group-hover:text-white flex items-center justify-center transition-colors duration-300"
                    >
                      {TECH_ICONS[item.id]}
                    </motion.div>
                    <span className="rounded-lg bg-[#f4f3ff] px-2.5 py-1 font-mono-code text-[11px] font-semibold text-[#6b5ce7]">
                      {item.tag}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#141416]">{item.name}</h3>
                  <p className="text-sm text-neutral-600 leading-relaxed">{item.purpose}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
