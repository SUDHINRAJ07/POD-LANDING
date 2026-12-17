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
    shortTag: 'Native C PDF Kernel',
    badge: 'Zero-Copy Raster',
    speedMetric: '200 → 600 DPI',
    roleTitle: 'Direct C-Speed PDF Rendering & Assembly',
    summary:
      'Parses complex print PDFs in milliseconds, extracts raw pixel buffers straight into memory, and enforces DeviceGray / CMYK / RGB stream fidelity.',
    howItRunsFast:
      'Runs a two-stage hybrid pass: detects page numbers cleanly at 200 DPI first, then renders only final print frames at crisp 600 DPI via native MuPDF C bindings.',
    dependencyProof:
      'Because PyMuPDF reads and writes internal PDF XRef objects natively, margins and trim resizing preserve every font and vector curve 100% losslessly.',
    withoutItImpact:
      'Without PyMuPDF, parsing 398 heavy pages would require external Java/Ghostscript bottlenecks and risk flattening vector text or stripping color spaces.',
    highlights: [
      'Direct buffer handoff to NumPy arrays',
      'Preserves fonts on border & trim tools',
      'Auto-detects BITMAP / GRAY / RGB / CMYK',
    ],
  },
  {
    id: 'opencv',
    name: 'OpenCV + NumPy',
    shortTag: 'SIMD Vision Engine',
    badge: 'C++ / SIMD Arrays',
    speedMetric: 'Sub-ms Filtering',
    roleTitle: 'Vectorized Ink Analysis, Streak & Dust Removal',
    summary:
      'Detects true folio baselines across all 6 layout zones while rejecting footnotes, edge scanner lines, and stray micro-dust specks.',
    howItRunsFast:
      'Uses C++ SIMD-accelerated cv2.connectedComponentsWithStats and cv2.distanceTransform on NumPy arrays instead of slow Python loops.',
    dependencyProof:
      'Only OpenCV + NumPy can scan full 600 DPI page bitmaps (~35M pixels per page) to separate thin 4-side scanner borders and 3 mm isolated dust from real serif text.',
    withoutItImpact:
      'Without SIMD computer vision, cleaning 600 DPI pages pixel-by-pixel in plain scripts would take hours and misalign running headers as page numbers.',
    highlights: [
      'SIMD connected components for edge lines',
      'L2 distance transform for 3 mm dust cleanup',
      'Statistical Y/X cluster lock across pages',
    ],
  },
  {
    id: 'workers',
    name: 'ProcessPoolExecutor',
    shortTag: '7-Core Parallel Engine',
    badge: 'Multi-Core CPU',
    speedMetric: '398 Pages / 2.25m',
    roleTitle: 'Parallel Multi-Core Chunk Scheduling',
    summary:
      'Bypasses single-threaded execution limits by splitting book pages into balanced chunks processed across up to 7 isolated CPU workers at once.',
    howItRunsFast:
      'Schedules dynamic chunks (n_workers x 2) simultaneously across CPU cores, compressing full 398-page 600 DPI runs down to 2.25 minutes.',
    dependencyProof:
      'Because each worker holds its own MuPDF + OpenCV context with Windows multiprocessing.freeze_support(), multi-hundred-page books scale linearly with CPU cores.',
    withoutItImpact:
      'Without multi-core workers, even fast vision routines run page-by-page on 1 core (~15+ mins for a 398-page 600 DPI manuscript).',
    highlights: [
      'Up to 7 concurrent worker processes',
      'Chunked batch ordering keeps page sequence exact',
      'Avg ~0.34s effective throughput per page',
    ],
  },
  {
    id: 'fastapi',
    name: 'FastAPI + AsyncIO + Pillow',
    shortTag: 'Zero-Disk RAM Pipeline',
    badge: 'Live Stream UI',
    speedMetric: '0 Temp Files on Disk',
    roleTitle: 'Non-Blocking Local API & In-Memory Image Streams',
    summary:
      'Coordinates asynchronous worker threads with real-time progress logs while converting cropped bitmaps cleanly inside io.BytesIO memory buffers.',
    howItRunsFast:
      'Streams 1-bit monochrome BMP/PNG buffers straight from Pillow RAM into PyMuPDF pages—eliminating hundreds of slow disk reads/writes.',
    dependencyProof:
      'FastAPI + WindowsProactorEventLoopPolicy + asyncio.to_thread keeps the dashboard responsive and live-streams LOG telemetry without blocking CPU workers.',
    withoutItImpact:
      'Without in-memory Pillow buffers and async streaming, saving 398 intermediate 600 DPI images to SSD/HDD would spike disk latency and freeze the UI.',
    highlights: [
      'Real-time LOG progress streaming to dashboard',
      'In-memory io.BytesIO 1-bit B&W conversion',
      'Auto-resolves writable output directories',
    ],
  },
  {
    id: 'packaging',
    name: 'PyInstaller + Inno Setup',
    shortTag: 'Offline Desktop Binary',
    badge: 'Zero Cloud Latency',
    speedMetric: '100% Local Privacy',
    roleTitle: 'Self-Contained Native Windows Executable',
    summary:
      'Packages Python, MuPDF, OpenCV, NumPy, FastAPI, and Uvicorn into a single double-click Windows desktop studio installer with LZMA2 compression.',
    howItRunsFast:
      'Zero network round-trips or 500 MB PDF upload delays—heavy print files stay on local NVMe/RAM from input selection to final save.',
    dependencyProof:
      'Pre-bundling native binaries via collect_all hooks ensures publishers run full multi-core C++ imaging speed without installing runtimes or exposing manuscripts.',
    withoutItImpact:
      'Without native bundling, users would need complex command-line environments or face slow cloud upload/download queues per manuscript revision.',
    highlights: [
      'Includes frozen multiprocessing support',
      'lzma2/ultra64 compact Windows setup',
      'Works air-gapped with full manuscript privacy',
    ],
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
    detail: 'Reads XRef tree & auto-detects color mode in ms',
  },
  {
    step: '02',
    label: '200 DPI Pre-Scan',
    tech: 'Fast Baseline Pass',
    detail: 'Finds 6-zone folio coordinates at 1/9th pixel cost',
  },
  {
    step: '03',
    label: 'SIMD Cleanup',
    tech: 'OpenCV + NumPy',
    detail: 'Erases 4-side streaks & 3 mm dust via distance transform',
  },
  {
    step: '04',
    label: '7-Worker Render',
    tech: 'ProcessPool + Pillow',
    detail: 'Renders & aligns chunks across 7 cores in RAM buffers',
  },
  {
    step: '05',
    label: 'Press PDF Out',
    tech: 'FastAPI Stream',
    detail: 'Writes 600 DPI DeviceGray PDF in ~2.25 mins',
  },
];
