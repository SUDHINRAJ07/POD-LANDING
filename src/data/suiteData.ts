export type ToolId = 'align' | 'crop' | 'border' | 'convert' | 'resize';

export interface BookTemplate {
  id: string;
  code: string;
  name: string;
  widthMm: number;
  heightMm: number;
  aspectLabel: string;
  useCase: string;
}

export interface ToolSpec {
  id: ToolId;
  title: string;
  shortTitle: string;
  inputSummary: string;
  outputFile: string;
  outputSummary: string;
  description: string;
  highlights: string[];
  badge: string;
}

export const BOOK_TEMPLATES: BookTemplate[] = [
  {
    id: '1',
    code: 'A5',
    name: 'A5 (Portrait)',
    widthMm: 148,
    heightMm: 210,
    aspectLabel: '148 x 210 mm',
    useCase: 'Pocket & Study Editions',
  },
  {
    id: '2',
    code: 'Demy',
    name: 'Demy (Portrait)',
    widthMm: 152,
    heightMm: 229,
    aspectLabel: '152 x 229 mm',
    useCase: 'Non-Fiction & Monographs',
  },
  {
    id: '3',
    code: 'Crown',
    name: 'Crown / Trade',
    widthMm: 156,
    heightMm: 234,
    aspectLabel: '156 x 234 mm',
    useCase: 'Trade Paperbacks',
  },
  {
    id: '4',
    code: 'Royal',
    name: 'Royal (Portrait)',
    widthMm: 170,
    heightMm: 244,
    aspectLabel: '170 x 244 mm',
    useCase: 'Reference & Biographies',
  },
  {
    id: '5',
    code: 'Superroyal',
    name: 'Superroyal',
    widthMm: 178,
    heightMm: 254,
    aspectLabel: '178 x 254 mm',
    useCase: '7x10 in Textbooks',
  },
  {
    id: '6',
    code: 'A4',
    name: 'A4 (Portrait)',
    widthMm: 210,
    heightMm: 297,
    aspectLabel: '210 x 297 mm',
    useCase: 'Workbooks & Manuals',
  },
];

export const SUITE_TOOLS: ToolSpec[] = [
  {
    id: 'align',
    title: 'Align PDF Numbers',
    shortTitle: 'Align Numbers',
    inputSummary: 'Shifted or uneven page numbers across scanned PDF pages',
    outputFile: 'book_aligned.pdf',
    outputSummary: 'Page numbers locked dynamically across all 6 layout zones',
    description:
      'Detect and lock page numbers dynamically across all 6 layout zones for extreme consistency.',
    highlights: [
      'All 6 zones: top & bottom left, center, right',
      'Keeps original book text and fonts untouched',
      'Supports 300, 600, or 1200 DPI + trim sizing',
    ],
    badge: '6-Zone Lock',
  },
  {
    id: 'border',
    title: 'Border PDF Adder',
    shortTitle: 'Border Adder',
    inputSummary: 'Pages missing safe spine gutters or outer trim padding',
    outputFile: 'book_border.pdf',
    outputSummary: 'Exact margins in millimeters around all 4 page edges',
    description:
      'Apply exact margins in millimeters to PDF pages without losing structural document metadata.',
    highlights: [
      'Custom Top, Bottom, Left & Right values in mm',
      'Built for spine binding and bleed allowance',
      'Preserves original fonts, rotations & layout',
    ],
    badge: 'MM Precision',
  },
  {
    id: 'convert',
    title: 'Convert PDF DPI',
    shortTitle: 'Convert DPI',
    inputSummary: 'Low-resolution or inconsistent color-mode book PDFs',
    outputFile: 'book_600DPI.pdf',
    outputSummary: 'Print-ready 600 DPI Bitmap, Grayscale, RGB, or CMYK PDF',
    description:
      'Convert every page to crisp 1-bit bitmap, Grayscale, RGB, or CMYK at your selected resolution.',
    highlights: [
      'Choose 1-Bit Bitmap, Grayscale, RGB, or CMYK',
      'Consistent target DPI across every single page',
      'Emits a per-page verification output report',
    ],
    badge: '600 DPI RIP',
  },
  {
    id: 'crop',
    title: 'Crop PDF Engine',
    shortTitle: 'Crop Engine',
    inputSummary: 'Raw book scans with dark binding streaks and stray dust dots',
    outputFile: 'book_cropped.pdf',
    outputSummary: 'Tightly cropped clean 600 DPI pages free from edge lines',
    description:
      'Detect real content boxes, reject scanner binding lines, erase dust spots, and crop to tight limits.',
    highlights: [
      'Removes 4-side edge scanner & binding lines',
      'Clears isolated dust specks around printed text',
      'Saves tight 1-bit 600 DPI print-ready output',
    ],
    badge: 'Clean Margins',
  },
  {
    id: 'resize',
    title: 'Resize PDF Template',
    shortTitle: 'Resize Template',
    inputSummary: 'Non-standard page dimensions that fail POD trim validation',
    outputFile: 'book_148x210.pdf',
    outputSummary: 'Centered onto A5, Demy, Crown, Royal, Superroyal, or A4',
    description:
      'Enforce standard publishing dimensions (A5, Royal, Crown, A4) with quick template selection.',
    highlights: [
      '6 standard presets from A5 to A4 portrait',
      'Zero stretching or text distortion on pages',
      'Ready for Amazon KDP, IngramSpark & presses',
    ],
    badge: '6 Book Trims',
  },
];

export const SAMPLE_OUTPUT_FEED = [
  'Input : raw_manuscript_398pages.pdf (398 pages)',
  'Crop  : Erased 4-side edge scanner lines & dust specks',
  'Align : Locked page numbers across all 398 pages',
  'Margins: Added 10 mm borders (14 mm spine gutter)',
  'Export: 600 DPI print-ready PDF saved to outputs/book_600DPI.pdf',
];
