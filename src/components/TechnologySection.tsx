import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Gauge,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PIPELINE_STAGES, TECH_LAYERS, type TechLayerId } from '../data/techStackData';
import { CountUpNumber, EASE_POD, Reveal, SPRING_TACTILE } from './MotionPrimitives';

const LAYER_ICONS: Record<TechLayerId, React.ReactNode> = {
  pymupdf: <Layers className="h-4 w-4" />,
  opencv: <Cpu className="h-4 w-4" />,
  workers: <Gauge className="h-4 w-4" />,
  fastapi: <Zap className="h-4 w-4" />,
  packaging: <ShieldCheck className="h-4 w-4" />,
};

export const TechnologySection: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<TechLayerId>('pymupdf');
  const [speedMode, setSpeedMode] = useState<'parallel' | 'single'>('parallel');
  const [activePipeIdx, setActivePipeIdx] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setActivePipeIdx((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  const activeTech = TECH_LAYERS.find((t) => t.id === selectedId) ?? TECH_LAYERS[0];

  return (
    <section
      id="technology"
      className="relative py-10 sm:py-12 lg:py-14 bg-[#ececef] border-t border-neutral-200/80 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 pod-studio-dots opacity-70" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 space-y-4 sm:space-y-5">
        {/* Compact Header */}
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <span className="inline-block rounded-full bg-white/90 border border-neutral-200 px-3 py-0.5 text-[11px] font-bold text-[#7565f5] uppercase tracking-wider">
              Technology &amp; Speed Engine
            </span>
            <h2 className="text-xl sm:text-3xl font-extrabold text-[#141416] tracking-tight">
              Engineered for{' '}
              <span className="bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7] bg-clip-text text-transparent">
                High-Speed Processing
              </span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-neutral-600 max-w-md">
            7-core parallel vision + C-speed PDF pipeline running 100% offline.
          </p>
        </Reveal>

        {/* Slim Speed Benchmark Row */}
        <Reveal className="rounded-2xl bg-white/85 backdrop-blur-md border border-neutral-200/90 p-3.5 sm:p-4 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#141416]">POD Text Suite (7 Parallel Workers + SIMD)</span>
                  <span className="font-mono-code font-bold text-[#6b5ce7]">~7x Faster</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#f4f4f7] border border-neutral-200/80 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '16%', opacity: speedMode === 'parallel' ? 1 : 0.4 }}
                    transition={{ duration: 0.65, ease: EASE_POD }}
                    className="h-full rounded-full bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-medium text-neutral-500">
                  <span>1-Core Sequential Baseline (No Workers / No SIMD)</span>
                  <span className="font-mono-code">1x Baseline</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#f4f4f7] border border-neutral-200/80 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '94%', opacity: speedMode === 'single' ? 1 : 0.45 }}
                    transition={{ duration: 0.8, ease: EASE_POD }}
                    className={`h-full rounded-full transition-colors ${
                      speedMode === 'single' ? 'bg-amber-600' : 'bg-neutral-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-2.5">
              <div className="inline-flex rounded-xl bg-[#f4f4f7] border border-neutral-200 p-1">
                <button
                  type="button"
                  onClick={() => setSpeedMode('parallel')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    speedMode === 'parallel'
                      ? 'bg-[#7565f5] text-white shadow-xs'
                      : 'text-neutral-600 hover:text-[#141416]'
                  }`}
                >
                  7-Worker
                </button>
                <button
                  type="button"
                  onClick={() => setSpeedMode('single')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    speedMode === 'single'
                      ? 'bg-[#141416] text-white shadow-xs'
                      : 'text-neutral-600 hover:text-[#141416]'
                  }`}
                >
                  1-Core
                </button>
              </div>

              <div className="flex items-center gap-2">
                <div className="rounded-xl bg-[#f4f3ff] border border-[#dcd7fe] px-3 py-1.5 text-center">
                  <span className="text-sm font-extrabold font-mono-code text-[#6b5ce7]">
                    <CountUpNumber value={speedMode === 'parallel' ? 7 : 1} suffix="x" />
                  </span>
                  <span className="block text-[10px] font-semibold text-neutral-600">Workers</span>
                </div>
                <div className="rounded-xl bg-[#f4f4f7] border border-neutral-200 px-3 py-1.5 text-center">
                  <span className="text-sm font-extrabold font-mono-code text-[#141416]">
                    {speedMode === 'parallel' ? '0.34s' : '2.30s'}
                  </span>
                  <span className="block text-[10px] font-semibold text-neutral-600">Per Page</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Compact Interactive Tech Selector + Dependency Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Right / Airy Uncluttered Detail Card */}
          <Reveal
            delay={0.05}
            className="order-1 lg:order-2 lg:col-span-7 bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-7 shadow-sm flex flex-col justify-center"
          >
            <motion.div
              key={activeTech.id}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE_POD }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center space-x-1.5 rounded-lg bg-[#f4f3ff] border border-[#dcd7fe] px-2.5 py-1 text-[11px] font-bold text-[#6b5ce7]">
                  {LAYER_ICONS[activeTech.id]}
                  <span>{activeTech.badge}</span>
                </span>
                <span className="font-mono-code text-[11px] font-bold text-[#141416] bg-[#f4f4f7] border border-neutral-200 px-2.5 py-1 rounded-lg">
                  {activeTech.speedMetric}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-lg sm:text-xl font-extrabold text-[#141416]">
                  {activeTech.name} &mdash; {activeTech.shortTag}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {activeTech.summary}
                </p>
              </div>

              <div className="border-l-2 border-[#7565f5] pl-3.5 py-0.5 space-y-0.5">
                <div className="flex items-center space-x-1.5 text-[11px] font-bold uppercase tracking-wider text-[#6b5ce7]">
                  <Zap className="h-3.5 w-3.5 shrink-0" />
                  <span>Speed Engine</span>
                </div>
                <p className="text-sm text-[#141416] leading-relaxed">
                  {activeTech.howItRunsFast}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="rounded-xl bg-[#f4f3ff]/75 border border-[#dcd7fe] p-3.5 space-y-1">
                  <div className="flex items-center space-x-1.5 text-[11px] font-bold text-[#6b5ce7] uppercase tracking-wider">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>With This Layer</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {activeTech.dependencyProof}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50/70 border border-amber-200/80 p-3.5 space-y-1">
                  <div className="flex items-center space-x-1.5 text-[11px] font-bold text-amber-800 uppercase tracking-wider">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>Without It</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-950/85 leading-relaxed">
                    {activeTech.withoutItImpact}
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>

          {/* Left / Compact Stack Selector List */}
          <Reveal className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between gap-2">
            {TECH_LAYERS.map((layer) => {
              const active = layer.id === selectedId;
              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={SPRING_TACTILE}
                  onClick={() => setSelectedId(layer.id)}
                  className={`relative w-full rounded-xl px-3.5 py-2.5 text-left border transition-all cursor-pointer flex items-center justify-between gap-2.5 overflow-hidden ${
                    active
                      ? 'bg-white border-2 border-[#7565f5] shadow-sm shadow-[#7565f5]/10'
                      : 'bg-white/75 border-neutral-200/90 hover:bg-white hover:border-[#7565f5]/50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tech-row-accent"
                      transition={SPRING_TACTILE}
                      className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[#7565f5]"
                    />
                  )}
                  <div className="flex items-center space-x-3 min-w-0">
                    <span
                      className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#7565f5] text-white'
                          : 'bg-[#f4f3ff] text-[#6b5ce7]'
                      }`}
                    >
                      {LAYER_ICONS[layer.id]}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs sm:text-sm font-bold text-[#141416] truncate">
                        {layer.name}
                      </div>
                      <div className="text-[11px] text-neutral-500 truncate">
                        {layer.shortTag}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1.5 shrink-0">
                    <span
                      className={`hidden sm:inline-block font-mono-code text-[10px] font-bold px-2 py-0.5 rounded ${
                        active
                          ? 'bg-[#f4f3ff] text-[#6b5ce7]'
                          : 'bg-[#f4f4f7] text-neutral-500'
                      }`}
                    >
                      {layer.speedMetric}
                    </span>
                    <ArrowRight
                      className={`h-3.5 w-3.5 transition-transform ${
                        active ? 'text-[#7565f5] translate-x-0.5' : 'text-neutral-400'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </Reveal>
        </div>

        {/* Slim 5-Stage Pipeline Strip */}
        <Reveal className="rounded-2xl bg-white/85 backdrop-blur-md border border-neutral-200/90 p-3.5 sm:p-4 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {PIPELINE_STAGES.map((stage, idx) => {
              const pulsing = idx === activePipeIdx;
              const stageLayerMap: TechLayerId[] = ['pymupdf', 'pymupdf', 'opencv', 'workers', 'fastapi'];
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setSelectedId(stageLayerMap[idx] ?? 'pymupdf')}
                  className={`relative rounded-xl border px-3 py-2 text-left transition-all duration-300 cursor-pointer overflow-hidden ${
                    pulsing
                      ? 'bg-[#f4f3ff] border-[#7565f5]'
                      : 'bg-[#f4f4f7]/75 border-neutral-200/80 hover:border-[#7565f5]/50 hover:bg-white'
                  }`}
                >
                  {pulsing && (
                    <motion.span
                      layoutId="tech-pipe-bar"
                      transition={SPRING_TACTILE}
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] font-bold text-[#6b5ce7]">
                      {stage.step} &bull; {stage.tech}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        pulsing ? 'bg-[#7565f5] animate-ping' : 'bg-neutral-300'
                      }`}
                    />
                  </div>
                  <div className="text-xs font-bold text-[#141416] mt-0.5">{stage.label}</div>
                  <p className="text-[11px] text-neutral-600 truncate">{stage.detail}</p>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
