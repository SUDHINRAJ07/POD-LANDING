import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const WORKFLOW_ITEMS = [
  '6-Zone Folio Alignment',
  '4-Side Edge & Dust Cleanup',
  'Exact Millimeter Margins',
  '600 DPI Print Sharpness',
  'A5 to A4 Book Trim Templates',
  '398 Pages in 2.25 Mins',
  'Amazon KDP & IngramSpark Ready',
  '100% Offline Windows Studio',
];

export const WorkflowMarquee: React.FC = () => {
  return (
    <div className="relative border-b border-[#e2d3c2]/80 bg-[#fffdf9]/85 backdrop-blur-md py-4 overflow-hidden select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#fffdf9] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#fffdf9] to-transparent z-10" />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex w-max items-center space-x-10 hover:[animation-play-state:paused]"
      >
        {[...WORKFLOW_ITEMS, ...WORKFLOW_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center space-x-2 text-xs font-semibold text-stone-600 whitespace-nowrap"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-amber-700 shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
