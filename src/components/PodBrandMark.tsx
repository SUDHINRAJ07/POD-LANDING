import React, { useId } from 'react';

interface PodBrandMarkProps {
  className?: string;
}

/**
 * Vector emblem faithful to POD Text Suite's circular book & PDF mark.
 * Renders crisply on any background with true edge transparency.
 */
export const PodBrandMark: React.FC<PodBrandMarkProps> = ({
  className = 'h-12 w-12',
}) => {
  const uid = useId().replace(/:/g, '');
  const ringGradId = `pod-ring-${uid}`;
  const coverGradId = `pod-cover-${uid}`;
  const pillGradId = `pod-pill-${uid}`;
  const pageGradId = `pod-page-${uid}`;

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="POD Text Suite Logo"
      className={className}
    >
      <defs>
        <linearGradient id={ringGradId} x1="65" y1="8" x2="92" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="48%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>

        <linearGradient id={coverGradId} x1="25" y1="30" x2="54" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>

        <linearGradient id={pageGradId} x1="56" y1="34" x2="92" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="78%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>

        <linearGradient id={pillGradId} x1="62" y1="59" x2="103" y2="79" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>

      {/* Outer tapered orbital brush crescent */}
      <path
        d="M66 9.5C37.2 8.2 13.5 31.4 13.5 60.4C13.5 89.2 36.8 111.5 64.5 110.5C82.4 109.8 97.4 98.4 103.5 81.8C96.4 95.8 81.8 105.4 64.8 105.8C39.2 106.4 19 85.8 19 60.2C19 34.4 39.8 13.8 66 9.5Z"
        fill={`url(#${ringGradId})`}
      />
      {/* Top brushstroke whisper lines */}
      <path
        d="M52 10.5C57.5 9.2 63.2 8.8 69.5 9.8"
        stroke="#7c3aed"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Right back blue top cover flap peeking behind open paper */}
      <path
        d="M56 36.5C64 31.2 76 28.4 84.5 27.6C85.5 27.5 86.2 28.3 86.2 29.3V36.8L56 42.5V36.5Z"
        fill="#1d4ed8"
      />

      {/* Open right white paper leaf */}
      <path
        d="M56 41.2C64.8 35.6 77.2 32.8 90.2 31.8C91.6 31.7 92.6 32.8 92.6 34.2V83.6C92.6 85.1 91.6 86.2 90.1 86.5C77.5 88.6 66 91.8 56 97.6V41.2Z"
        fill={`url(#${pageGradId})`}
        stroke="#cbd5e1"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />

      {/* Book page lines */}
      <path
        d="M64 49.5C71 46.8 78.5 45.2 85.5 44.5"
        stroke="#94a3b8"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d="M64 56.2C71 53.5 78.5 51.9 85.5 51.2"
        stroke="#94a3b8"
        strokeWidth="2.1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M64 81.8C70.5 79.4 77.5 77.9 84.5 77.3"
        stroke="#94a3b8"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Left solid indigo-cyan book cover */}
      <path
        d="M27.6 32.8C27.6 31.4 28.9 30.5 30.2 30.9C40.4 33.7 48.6 37.3 56 41.2V97.6C46.8 92.4 38.4 89.2 29.8 87.2C28.4 86.9 27.6 85.8 27.6 84.3V32.8Z"
        fill={`url(#${coverGradId})`}
      />

      {/* Center book spine highlight */}
      <path d="M56 41.2V97.6" stroke="#1e293b" strokeWidth="1.2" opacity="0.35" />

      {/* Vibrant PDF badge across right page */}
      <rect
        x="62"
        y="59.5"
        width="40"
        height="19.5"
        rx="5.2"
        fill={`url(#${pillGradId})`}
        stroke="#a78bfa"
        strokeWidth="0.8"
      />
      <text
        x="82"
        y="73.2"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="11.8"
        fontWeight="800"
        fontFamily="Inter, system-ui, -apple-system, sans-serif"
        letterSpacing="0.4"
      >
        PDF
      </text>

      {/* Top-right floating digital squares */}
      <rect x="94.5" y="21.5" width="7.2" height="7.2" rx="1.2" fill="#3b82f6" />
      <rect x="94.2" y="32.5" width="4.8" height="4.8" rx="0.9" fill="#6d28d9" />
      <rect x="103.5" y="29" width="9.2" height="9.2" rx="1.4" fill="#6d28d9" />
      <rect x="94" y="42" width="7.6" height="7.6" rx="1.2" fill="#7c3aed" />
      <rect x="104" y="42.5" width="4.8" height="4.8" rx="0.9" fill="#4f46e5" />
      <rect x="111.5" y="42" width="4.6" height="4.6" rx="0.9" fill="#0ea5e9" />
      <rect x="102.5" y="51.2" width="4.4" height="4.4" rx="0.8" fill="#4338ca" />
      <rect x="111.5" y="18.2" width="8.4" height="8.4" rx="1.3" fill="#5b21b6" />
    </svg>
  );
};
