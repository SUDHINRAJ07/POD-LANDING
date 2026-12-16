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
    inputSummary: 'Shifted scanned page numbers',
    outputFile: 'book_aligned.pdf',
    outputSummary: 'Locked across all 6 layout zones',
    description: 'Lock page numbers cleanly across all 6 layout zones.',
    highlights: [
      'Top & bottom 6 layout zones',
      'Original book text untouched',
      '300, 600 & 1200 DPI ready',
    ],
    badge: '6-Zone Lock',
  },
  {
    id: 'border',
    title: 'Border PDF Adder',
    shortTitle: 'Border Adder',
    inputSummary: 'Pages missing safe trim margins',
    outputFile: 'book_border.pdf',
    outputSummary: 'Exact margins in millimeters',
    description: 'Add exact millimeter margins on all 4 sides.',
    highlights: [
      'Custom Top, Bottom, Left & Right mm',
      'Safe spine binding & bleed margins',
      'Keeps original fonts & rotation',
    ],
    badge: 'MM Precision',
  },
  {
    id: 'convert',
    title: 'Convert PDF DPI',
    shortTitle: 'Convert DPI',
    inputSummary: 'Low-DPI or mixed color PDFs',
    outputFile: 'book_600DPI.pdf',
    outputSummary: 'Crisp 600 DPI print formats',
    description: 'Convert PDF pages to sharp 600 DPI Bitmap, Gray, RGB or CMYK.',
    highlights: [
      '1-Bit Bitmap, Gray, RGB & CMYK',
      'Uniform target DPI per page',
      'Per-page quality check report',
    ],
    badge: '600 DPI RIP',
  },
  {
    id: 'crop',
    title: 'Crop PDF Engine',
    shortTitle: 'Crop Engine',
    inputSummary: 'Raw scans with dark edges & dust',
    outputFile: 'book_cropped.pdf',
    outputSummary: 'Clean trimmed 600 DPI pages',
    description: 'Remove dark scanner lines and dust, then crop clean.',
    highlights: [
      'Erases 4-side binding streaks',
      'Clears stray background dust',
      'Saves tight 600 DPI output',
    ],
    badge: 'Clean Margins',
  },
  {
    id: 'resize',
    title: 'Resize PDF Template',
    shortTitle: 'Resize Template',
    inputSummary: 'Non-standard PDF trim sizes',
    outputFile: 'book_148x210.pdf',
    outputSummary: 'Centered on A5 to A4 trims',
    description: 'Center pages cleanly onto A5 to A4 book trims.',
    highlights: [
      '6 standard presets from A5 to A4',
      'Zero stretching or text distortion',
      'KDP & IngramSpark ready',
    ],
    badge: '6 Book Trims',
  },
];

export const SAMPLE_OUTPUT_FEED = [
  'Input : raw_book.pdf (398 pages)',
  'Crop  : Scanner edges & dust cleared',
  'Align : Page numbers locked',
  'Margin: 10 mm borders + 14 mm spine',
  'Saved : outputs/book_600DPI.pdf',
];
