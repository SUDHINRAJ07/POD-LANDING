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
      className="relative py-14 sm:py-24 lg:py-28 bg-[#ececef] border-t border-neutral-200/80 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 pod-studio-dots opacity-70" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 space-y-10 sm:space-y-12">
        {/* Section Heading */}
        <Reveal className="max-w-3xl mx-auto text-center space-y-3">
          <span className="inline-block rounded-full bg-white/90 border border-neutral-200 px-3.5 py-1 text-xs font-bold text-[#7565f5] uppercase tracking-wider shadow-xs">
            Technology &amp; Speed Engine
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141416] tracking-tight">
            Built to Process 398 Pages in{' '}
            <span className="bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7] bg-clip-text text-transparent">
              2.25 Minutes
            </span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 max-w-2xl mx-auto">
            See every technology inside POD Text Suite, how fast it executes across 7 workers, and why each layer is essential for 600 DPI accuracy.
          </p>
        </Reveal>

        {/* Speed Benchmark Comparison Strip */}
        <Reveal className="rounded-2xl bg-white/85 backdrop-blur-md border border-neutral-200/90 p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#6b5ce7]">
                <Gauge className="h-4 w-4" />
                <span>Why It Runs This Fast (398-Page 600 DPI Benchmark)</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#141416]">
                Parallel 7-Worker Stack vs Single-Core Processing
              </h3>
            </div>

            <div className="inline-flex rounded-xl bg-[#f4f4f7] border border-neutral-200 p-1 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setSpeedMode('parallel')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  speedMode === 'parallel'
                    ? 'bg-[#7565f5] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-[#141416]'
                }`}
              >
                7-Worker Engine
              </button>
              <button
                type="button"
                onClick={() => setSpeedMode('single')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  speedMode === 'single'
                    ? 'bg-[#141416] text-white shadow-sm'
                    : 'text-neutral-600 hover:text-[#141416]'
                }`}
              >
                1-Core Baseline
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            <div className="md:col-span-2 space-y-3">
              {/* POD Parallel Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#141416]">
                    POD Text Suite (PyMuPDF + OpenCV SIMD + 7 Workers)
                  </span>
                  <span className="font-mono-code font-bold text-[#6b5ce7]">2.25 mins</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#f4f4f7] border border-neutral-200/80 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: '16%',
                      opacity: speedMode === 'parallel' ? 1 : 0.4,
                    }}
                    transition={{ duration: 0.65, ease: EASE_POD }}
                    className="h-full rounded-full bg-gradient-to-r from-[#6c7df7] via-[#7565f5] to-[#a855f7]"
                  />
                </div>
              </div>

              {/* Single Core Sequential Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-neutral-500">
                  <span>Standard 1-Core Sequential Script (No Workers / No SIMD)</span>
                  <span className="font-mono-code">~15+ mins</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#f4f4f7] border border-neutral-200/80 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: '94%',
                      opacity: speedMode === 'single' ? 1 : 0.45,
                    }}
                    transition={{ duration: 0.8, ease: EASE_POD }}
                    className={`h-full rounded-full transition-colors ${
                      speedMode === 'single' ? 'bg-amber-600' : 'bg-neutral-400'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* Measured Numbers Box */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl bg-[#f4f3ff] border border-[#dcd7fe] p-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold font-mono-code text-[#6b5ce7]">
                  <CountUpNumber value={speedMode === 'parallel' ? 7 : 1} suffix="x" />
                </div>
                <div className="text-[11px] font-semibold text-neutral-600">
                  {speedMode === 'parallel' ? 'Parallel Workers' : 'Single Core'}
                </div>
              </div>

              <div className="rounded-xl bg-[#f4f4f7] border border-neutral-200 p-3 text-center">
                <div className="text-xl sm:text-2xl font-extrabold font-mono-code text-[#141416]">
                  {speedMode === 'parallel' ? '0.34s' : '2.30s'}
                </div>
                <div className="text-[11px] font-semibold text-neutral-600">Avg Per Page</div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Interactive Technology & Dependency Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Right / Mobile-First Dependency Card */}
          <Reveal
            delay={0.05}
            className="order-1 lg:order-2 lg:col-span-7 bg-white border border-neutral-200/90 rounded-2xl p-5 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
          >
            <motion.div
              key={activeTech.id}
              initial={{ opacity: 0.35, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, ease: EASE_POD }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center space-x-1.5 rounded-lg bg-[#f4f3ff] border border-[#dcd7fe] px-2.5 py-1 text-xs font-bold text-[#6b5ce7]">
                  {LAYER_ICONS[activeTech.id]}
                  <span>{activeTech.badge}</span>
                </span>
                <span className="font-mono-code text-xs font-bold text-[#141416] bg-[#f4f4f7] border border-neutral-200 px-2.5 py-1 rounded-lg">
                  {activeTech.speedMetric}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#141416]">
                  {activeTech.name} — {activeTech.shortTag}
                </h3>
                <p className="text-sm font-semibold text-[#6b5ce7]">{activeTech.roleTitle}</p>
                <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-1">
                  {activeTech.summary}
                </p>
              </div>

              {/* How Fast It Runs */}
              <div className="rounded-xl bg-[#f4f4f7] border border-neutral-200/90 p-4 space-y-1.5">
                <div className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-[#141416]">
                  <Zap className="h-3.5 w-3.5 text-[#7565f5]" />
                  <span>How It Accelerates Execution</span>
                </div>
                <p className="text-sm text-neutral-700 leading-relaxed">
                  {activeTech.howItRunsFast}
                </p>
              </div>

              {/* With vs Without Dependency Proof */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-xl bg-[#f4f3ff]/80 border border-[#dcd7fe] p-4 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-[#6b5ce7] uppercase tracking-wider">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Why This Runs Cleanly</span>
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {activeTech.dependencyProof}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50/75 border border-amber-200/90 p-4 space-y-1.5">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-amber-800 uppercase tracking-wider">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span>Without This Layer</span>
                  </div>
                  <p className="text-xs sm:text-sm text-amber-950/85 leading-relaxed">
                    {activeTech.withoutItImpact}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Key Guarantees */}
            <div className="pt-4 border-t border-neutral-200/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {activeTech.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center space-x-1.5 text-xs font-semibold text-neutral-700"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#7565f5] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Left / Tech Selector List */}
          <Reveal className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-between gap-2.5">
            {TECH_LAYERS.map((layer) => {
              const active = layer.id === selectedId;
              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  whileHover={{ x: 3 }}
                  whileTap={{ scale: 0.99 }}
                  transition={SPRING_TACTILE}
                  onClick={() => setSelectedId(layer.id)}
                  className={`w-full rounded-2xl p-4 text-left border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                    active
                      ? 'bg-white border-2 border-[#7565f5] shadow-md shadow-[#7565f5]/10'
                      : 'bg-white/75 border-neutral-200/90 hover:bg-white hover:border-[#7565f5]/50'
                  }`}
                >
                  <div className="flex items-center space-x-3.5 min-w-0">
                    <span
                      className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                        active
                          ? 'bg-[#7565f5] text-white'
                          : 'bg-[#f4f3ff] text-[#6b5ce7]'
                      }`}
                    >
                      {LAYER_ICONS[layer.id]}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#141416] truncate">
                        {layer.name}
                      </div>
                      <div className="text-xs text-neutral-500 truncate">
                        {layer.shortTag}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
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
                      className={`h-4 w-4 transition-transform ${
                        active ? 'text-[#7565f5] translate-x-0.5' : 'text-neutral-400'
                      }`}
                    />
                  </div>
                </motion.button>
              );
            })}
          </Reveal>
        </div>

        {/* 5-Stage End-to-End Runtime Flow */}
        <Reveal className="rounded-2xl bg-white/85 backdrop-blur-md border border-neutral-200/90 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#6b5ce7]">
              End-to-End Page Execution Flow
            </span>
            <span className="text-xs font-mono-code text-neutral-500">
              100% Local Memory Pipeline &bull; Zero Cloud Upload
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const pulsing = idx === activePipeIdx;
              return (
                <div
                  key={stage.step}
                  className={`rounded-xl border p-3.5 transition-all duration-300 ${
                    pulsing
                      ? 'bg-[#f4f3ff] border-[#7565f5] shadow-xs'
                      : 'bg-[#f4f4f7]/75 border-neutral-200/80'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono-code text-[11px] font-bold text-[#6b5ce7]">
                      {stage.step}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        pulsing ? 'bg-[#7565f5] animate-ping' : 'bg-neutral-300'
                      }`}
                    />
                  </div>
                  <div className="text-xs font-bold text-[#141416]">{stage.label}</div>
                  <div className="text-[11px] font-semibold text-[#7565f5] mt-0.5">
                    {stage.tech}
                  </div>
                  <p className="text-[11px] text-neutral-600 mt-1 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
