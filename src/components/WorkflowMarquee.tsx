import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const WORKFLOW_ITEMS = [
  '6-Zone Folio Alignment',
  '4-Side Edge & Dust Cleanup',
  'Exact Millimeter Margins',
  '600 DPI Print Sharpness',
  'A5 to A4 Book Trim Templates',
  'Multi-Core Parallel Speed',
  'Amazon KDP & IngramSpark Ready',
  '100% Offline Windows Studio',
];

export const WorkflowMarquee: React.FC = () => {
  return (
    <div className="pod-marquee-group relative border-y border-neutral-200/80 bg-white/85 backdrop-blur-md py-3.5 overflow-hidden select-none">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#ececef] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#ececef] to-transparent z-10" />

      <div className="pod-marquee-track items-center space-x-10">
        {[...WORKFLOW_ITEMS, ...WORKFLOW_ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center space-x-2 text-xs font-semibold text-neutral-700 hover:text-[#6b5ce7] transition-colors whitespace-nowrap"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-[#7565f5] shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
