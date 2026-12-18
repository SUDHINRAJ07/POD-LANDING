export type TechLayerId =
  | 'pymupdf'
  | 'opencv'
  | 'pillow'
  | 'python'
  | 'fastapi'
  | 'packaging';

export interface TechItem {
  id: TechLayerId;
  name: string;
  tag: string;
  purpose: string;
}

export const TECH_ITEMS: TechItem[] = [
  {
    id: 'pymupdf',
    name: 'PyMuPDF (fitz)',
    tag: 'PDF Engine',
    purpose: 'Fast PDF parsing, 600 DPI rendering, and clean vector output.',
  },
  {
    id: 'opencv',
    name: 'OpenCV + NumPy',
    tag: 'Vision Math',
    purpose: '6-zone page-number detection, edge cleanup, and dust removal.',
  },
  {
    id: 'pillow',
    name: 'Pillow (PIL)',
    tag: 'Image Imaging',
    purpose: '1-bit monochrome, grayscale, RGB, and CMYK image formatting.',
  },
  {
    id: 'python',
    name: 'Python + ProcessPool',
    tag: 'Multi-Core',
    purpose: 'Parallel CPU workers processing multi-page books rapidly.',
  },
  {
    id: 'fastapi',
    name: 'FastAPI + Uvicorn',
    tag: 'Local Server',
    purpose: 'Live progress streaming and desktop browser studio interface.',
  },
  {
    id: 'packaging',
    name: 'PyInstaller + Inno Setup',
    tag: 'Desktop App',
    purpose: 'Standalone offline Windows executable and one-click installer.',
  },
];
