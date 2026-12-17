export type TechLayerId = 'pymupdf' | 'opencv' | 'workers' | 'fastapi' | 'packaging';

export interface TechLayerSpec {
  id: TechLayerId;
  name: string;
  shortTag: string;
  badge: string;
  speedMetric: string;
  roleTitle: string;
  summary: string;
  howItRunsFast: string;
  dependencyProof: string;
  withoutItImpact: string;
  highlights: string[];
}

export const TECH_LAYERS: TechLayerSpec[] = [
  {
    id: 'pymupdf',
    name: 'PyMuPDF (fitz)',
    shortTag: 'C-Speed PDF Core',
    badge: 'Zero-Copy Raster',
    speedMetric: '200 -> 600 DPI',
    roleTitle: 'Native C Parsing & Vector Preservation',
    summary: 'C-backed PDF engine handling full color spaces cleanly.',
    howItRunsFast: 'Scans fast at 200 DPI, renders final output at 600 DPI.',
    dependencyProof: 'Fonts & layout stay 100% lossless.',
    withoutItImpact: 'Slow parsing & broken typography.',
    highlights: ['NumPy buffer handoff', 'Lossless fonts', 'Auto color modes'],
  },
  {
    id: 'opencv',
    name: 'OpenCV + NumPy',
    shortTag: 'SIMD Vision Engine',
    badge: 'SIMD Vector Math',
    speedMetric: 'Sub-ms Cleanup',
    roleTitle: '6-Zone Alignment, Edge & Dust Removal',
    summary: 'SIMD vision math for precision alignment and page cleanup.',
    howItRunsFast: 'Runs connected components & distance transforms in C++.',
    dependencyProof: 'Cleans edge lines & 3 mm dust safely.',
    withoutItImpact: 'Headers misalign & dust spots remain.',
    highlights: ['SIMD cleanup', '3 mm dust filter', '6-zone lock'],
  },
  {
    id: 'workers',
    name: 'ProcessPoolExecutor',
    shortTag: '7-Core Parallel Engine',
    badge: 'Multi-Core CPU',
    speedMetric: '7x Multi-Core',
    roleTitle: 'Parallel Multi-Core Batch Scheduling',
    summary: 'Parallel CPU worker pool for multi-hundred-page books.',
    howItRunsFast: 'Processes balanced page chunks across 7 workers at once.',
    dependencyProof: '7x faster multi-core batch execution.',
    withoutItImpact: '1-core queue runs up to 7x slower.',
    highlights: ['7 CPU workers', 'Ordered chunks', 'True parallelism'],
  },
  {
    id: 'fastapi',
    name: 'FastAPI + AsyncIO + Pillow',
    shortTag: 'Zero-Disk RAM Pipeline',
    badge: 'In-Memory Stream',
    speedMetric: '0 Temp Files',
    roleTitle: 'Non-Blocking UI & BytesIO Buffers',
    summary: 'Async local server with in-memory RAM image streaming.',
    howItRunsFast: 'Passes io.BytesIO page buffers directly in RAM.',
    dependencyProof: 'Live UI updates with zero disk bottlenecks.',
    withoutItImpact: 'Temp disk writes choke speed & freeze UI.',
    highlights: ['Live progress UI', 'BytesIO buffers', 'Zero SSD I/O'],
  },
  {
    id: 'packaging',
    name: 'PyInstaller + Inno Setup',
    shortTag: 'Offline Desktop App',
    badge: 'Zero Cloud Latency',
    speedMetric: '100% Offline',
    roleTitle: 'Standalone Native Windows Executable',
    summary: 'Standalone native Windows app with LZMA2 compression.',
    howItRunsFast: 'Runs straight on local CPU/RAM with zero cloud wait.',
    dependencyProof: 'Instant offline launch with full privacy.',
    withoutItImpact: 'Manual Python setup & slow uploads.',
    highlights: ['Offline binary', 'Full privacy', 'One-click setup'],
  },
];

export interface PipelineStage {
  step: string;
  label: string;
  tech: string;
  detail: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    label: 'PDF Stream Open',
    tech: 'PyMuPDF (fitz)',
    detail: 'Reads XRef & color modes in ms',
  },
  {
    step: '02',
    label: '200 DPI Pre-Scan',
    tech: 'Hybrid Pass',
    detail: 'Locates 6-zone coordinates fast',
  },
  {
    step: '03',
    label: 'SIMD Cleanup',
    tech: 'OpenCV + NumPy',
    detail: 'Strips streaks & <=3 mm dust',
  },
  {
    step: '04',
    label: '7-Worker Render',
    tech: 'ProcessPool + Pillow',
    detail: 'Processes chunks across 7 cores',
  },
  {
    step: '05',
    label: 'Press PDF Out',
    tech: 'FastAPI Stream',
    detail: 'Saves crisp 600 DPI PDF stream',
  },
];
