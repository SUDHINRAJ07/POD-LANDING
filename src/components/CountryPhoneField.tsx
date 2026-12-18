import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';

export interface CountryOption {
  iso: string;
  name: string;
  dial: string;
  minDigits: number;
  maxDigits: number;
  example: string;
}

export const COUNTRY_OPTIONS: CountryOption[] = [
  { iso: 'IN', name: 'India', dial: '+91', minDigits: 10, maxDigits: 10, example: '9876543210' },
  { iso: 'US', name: 'United States', dial: '+1', minDigits: 10, maxDigits: 10, example: '4155550132' },
  { iso: 'GB', name: 'United Kingdom', dial: '+44', minDigits: 10, maxDigits: 10, example: '7700900123' },
  { iso: 'AE', name: 'United Arab Emirates', dial: '+971', minDigits: 9, maxDigits: 9, example: '501234567' },
  { iso: 'SG', name: 'Singapore', dial: '+65', minDigits: 8, maxDigits: 8, example: '81234567' },
  { iso: 'AU', name: 'Australia', dial: '+61', minDigits: 9, maxDigits: 9, example: '412345678' },
  { iso: 'CA', name: 'Canada', dial: '+1', minDigits: 10, maxDigits: 10, example: '4165550198' },
  { iso: 'DE', name: 'Germany', dial: '+49', minDigits: 10, maxDigits: 11, example: '15123456789' },
  { iso: 'FR', name: 'France', dial: '+33', minDigits: 9, maxDigits: 9, example: '612345678' },
  { iso: 'NL', name: 'Netherlands', dial: '+31', minDigits: 9, maxDigits: 9, example: '612345678' },
  { iso: 'IT', name: 'Italy', dial: '+39', minDigits: 9, maxDigits: 10, example: '3123456789' },
  { iso: 'ES', name: 'Spain', dial: '+34', minDigits: 9, maxDigits: 9, example: '612345678' },
  { iso: 'CH', name: 'Switzerland', dial: '+41', minDigits: 9, maxDigits: 9, example: '781234567' },
  { iso: 'SE', name: 'Sweden', dial: '+46', minDigits: 9, maxDigits: 9, example: '701234567' },
  { iso: 'IE', name: 'Ireland', dial: '+353', minDigits: 9, maxDigits: 9, example: '871234567' },
  { iso: 'PL', name: 'Poland', dial: '+48', minDigits: 9, maxDigits: 9, example: '501234567' },
  { iso: 'JP', name: 'Japan', dial: '+81', minDigits: 10, maxDigits: 10, example: '9012345678' },
  { iso: 'KR', name: 'South Korea', dial: '+82', minDigits: 9, maxDigits: 10, example: '1012345678' },
  { iso: 'MY', name: 'Malaysia', dial: '+60', minDigits: 9, maxDigits: 10, example: '123456789' },
  { iso: 'ID', name: 'Indonesia', dial: '+62', minDigits: 10, maxDigits: 12, example: '81234567890' },
  { iso: 'PH', name: 'Philippines', dial: '+63', minDigits: 10, maxDigits: 10, example: '9171234567' },
  { iso: 'SA', name: 'Saudi Arabia', dial: '+966', minDigits: 9, maxDigits: 9, example: '501234567' },
  { iso: 'QA', name: 'Qatar', dial: '+974', minDigits: 8, maxDigits: 8, example: '55123456' },
  { iso: 'OM', name: 'Oman', dial: '+968', minDigits: 8, maxDigits: 8, example: '92123456' },
  { iso: 'KW', name: 'Kuwait', dial: '+965', minDigits: 8, maxDigits: 8, example: '50123456' },
  { iso: 'LK', name: 'Sri Lanka', dial: '+94', minDigits: 9, maxDigits: 9, example: '712345678' },
  { iso: 'BD', name: 'Bangladesh', dial: '+880', minDigits: 10, maxDigits: 10, example: '1712345678' },
  { iso: 'NP', name: 'Nepal', dial: '+977', minDigits: 10, maxDigits: 10, example: '9841234567' },
  { iso: 'NZ', name: 'New Zealand', dial: '+64', minDigits: 8, maxDigits: 10, example: '211234567' },
  { iso: 'BR', name: 'Brazil', dial: '+55', minDigits: 10, maxDigits: 11, example: '11987654321' },
  { iso: 'MX', name: 'Mexico', dial: '+52', minDigits: 10, maxDigits: 10, example: '5512345678' },
  { iso: 'ZA', name: 'South Africa', dial: '+27', minDigits: 9, maxDigits: 9, example: '821234567' },
];

export const CountryFlag: React.FC<{ iso: string }> = ({ iso }) => {
  switch (iso) {
    case 'IN':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="5.33" fill="#FF9933" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#138808" />
          <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.9" />
        </svg>
      );
    case 'US':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.3" y="0" fill="#B22234" />
          <rect width="24" height="2.3" y="4.6" fill="#B22234" />
          <rect width="24" height="2.3" y="9.2" fill="#B22234" />
          <rect width="24" height="2.3" y="13.7" fill="#B22234" />
          <rect width="10.5" height="9.2" fill="#3C3B6E" />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="2.8" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.3" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.2" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.4" />
        </svg>
      );
    case 'AE':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect x="6" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
          <rect width="6.5" height="16" fill="#FF0000" />
        </svg>
      );
    case 'SG':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="8" fill="#EF3340" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
          <circle cx="6.2" cy="4" r="2.2" fill="#FFFFFF" />
          <circle cx="7.1" cy="4" r="1.9" fill="#EF3340" />
        </svg>
      );
    case 'AU':
    case 'NZ':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#012169" />
          <path d="M5 0V8M0 4H10" stroke="#FFFFFF" strokeWidth="2.4" />
          <path d="M5 0V8M0 4H10" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="17.5" cy="5" r="1.1" fill={iso === 'NZ' ? '#EF4444' : '#FFFFFF'} />
          <circle cx="19.5" cy="10.5" r="1.1" fill={iso === 'NZ' ? '#EF4444' : '#FFFFFF'} />
          <circle cx="15" cy="11.5" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="6" height="16" fill="#D80621" />
          <rect x="6" width="12" height="16" fill="#FFFFFF" />
          <rect x="18" width="6" height="16" fill="#D80621" />
          <path d="M12 4L13.5 7.5L15.5 7L14 9.5L15 11.5L12 10.2L9 11.5L10 9.5L8.5 7L10.5 7.5Z" fill="#D80621" />
        </svg>
      );
    case 'DE':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="5.33" fill="#000000" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case 'FR':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="8" height="16" fill="#002395" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case 'NL':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="5.33" fill="#AE1C28" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#21468B" />
        </svg>
      );
    case 'IT':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE2B37" />
        </svg>
      );
    case 'ES':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="4" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect y="12" width="24" height="4" fill="#AA151B" />
        </svg>
      );
    case 'CH':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#D52B1E" />
          <rect x="10.2" y="3.5" width="3.6" height="9" fill="#FFFFFF" />
          <rect x="7.5" y="6.2" width="9" height="3.6" fill="#FFFFFF" />
        </svg>
      );
    case 'SE':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#006AA7" />
          <rect x="6.5" width="3" height="16" fill="#FECC00" />
          <rect y="6.5" width="24" height="3" fill="#FECC00" />
        </svg>
      );
    case 'IE':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="8" height="16" fill="#169B62" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#FF883E" />
        </svg>
      );
    case 'PL':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="8" fill="#FFFFFF" />
          <rect y="8" width="24" height="8" fill="#DC143C" />
        </svg>
      );
    case 'JP':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
        </svg>
      );
    case 'KR':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#FFFFFF" />
          <path d="M12 4.5A3.5 3.5 0 0 1 12 11.5A1.75 1.75 0 0 1 12 8A1.75 1.75 0 0 0 12 4.5Z" fill="#CD2E3A" />
          <path d="M12 4.5A3.5 3.5 0 0 0 12 11.5A1.75 1.75 0 0 0 12 8A1.75 1.75 0 0 1 12 4.5Z" fill="#0047A0" />
        </svg>
      );
    case 'MY':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.4" y="0" fill="#CC0001" />
          <rect width="24" height="2.4" y="4.8" fill="#CC0001" />
          <rect width="24" height="2.4" y="9.6" fill="#CC0001" />
          <rect width="24" height="2.4" y="13.6" fill="#CC0001" />
          <rect width="11" height="9" fill="#010066" />
          <circle cx="5.5" cy="4.5" r="2.2" fill="#FFCC00" />
        </svg>
      );
    case 'ID':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="8" fill="#FF0000" />
          <rect y="8" width="24" height="8" fill="#FFFFFF" />
        </svg>
      );
    case 'PH':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="8" fill="#0038A8" />
          <rect y="8" width="24" height="8" fill="#CE1126" />
          <polygon points="0,0 10,8 0,16" fill="#FFFFFF" />
          <circle cx="3.8" cy="8" r="1.6" fill="#FCD116" />
        </svg>
      );
    case 'SA':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#006C35" />
          <rect x="6" y="6.5" width="12" height="1.8" rx="0.9" fill="#FFFFFF" />
          <rect x="7" y="10" width="10" height="1.1" rx="0.5" fill="#FFFFFF" />
        </svg>
      );
    case 'QA':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#8D1B3D" />
          <polygon points="0,0 8,0 10,2 8,4 10,6 8,8 10,10 8,12 10,14 8,16 0,16" fill="#FFFFFF" />
        </svg>
      );
    case 'OM':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="5.33" fill="#FFFFFF" />
          <rect y="5.33" width="24" height="5.34" fill="#DB161B" />
          <rect y="10.67" width="24" height="5.33" fill="#008000" />
          <rect width="6.5" height="16" fill="#DB161B" />
        </svg>
      );
    case 'KW':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="5.33" fill="#007A3D" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#CE1126" />
          <polygon points="0,0 7,5 7,11 0,16" fill="#000000" />
        </svg>
      );
    case 'LK':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#FFBE29" />
          <rect x="1.5" y="1.5" width="3.5" height="13" fill="#00534E" />
          <rect x="5" y="1.5" width="3.5" height="13" fill="#EB7400" />
          <rect x="9.5" y="1.5" width="13" height="13" fill="#8D153A" />
        </svg>
      );
    case 'BD':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#006A4E" />
          <circle cx="10.8" cy="8" r="4.2" fill="#F42A41" />
        </svg>
      );
    case 'NP':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#FFFFFF" />
          <polygon points="5,1 18,7 10,7 19,15 5,15" fill="#DC143C" stroke="#003893" strokeWidth="1.2" />
        </svg>
      );
    case 'BR':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3" fill="#002776" />
        </svg>
      );
    case 'MX':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="8" height="16" fill="#006847" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE1126" />
          <circle cx="12" cy="8" r="1.6" fill="#8B5E3C" />
        </svg>
      );
    case 'ZA':
      return (
        <svg viewBox="0 0 24 16" className="w-5 h-3.5 rounded-[2px] border border-black/10 shrink-0">
          <rect width="24" height="8" fill="#E03C31" />
          <rect y="8" width="24" height="8" fill="#001489" />
          <polygon points="0,2 10,8 0,14" fill="#000000" stroke="#FFB81C" strokeWidth="1.4" />
          <path d="M0,0 L11,8 L0,16 M11,8 L24,8" stroke="#007749" strokeWidth="3" fill="none" />
        </svg>
      );
    default:
      return (
        <span className="inline-flex items-center justify-center w-5 h-3.5 rounded-[2px] bg-[#f4f3ff] text-[8px] font-bold text-[#6b5ce7]">
          {iso}
        </span>
      );
  }
};

interface CountryPhoneFieldProps {
  selectedCountry: CountryOption;
  onSelectCountry: (country: CountryOption) => void;
  phoneNumber: string;
  onChangePhoneNumber: (value: string) => void;
}

export const CountryPhoneField: React.FC<CountryPhoneFieldProps> = ({
  selectedCountry,
  onSelectCountry,
  phoneNumber,
  onChangePhoneNumber,
}) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [limitError, setLimitError] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const errorTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const triggerLimitError = () => {
    setLimitError(true);
    if (errorTimerRef.current) window.clearTimeout(errorTimerRef.current);
    errorTimerRef.current = window.setTimeout(() => setLimitError(false), 320);

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        void ctx.resume();
      }

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(340, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.11);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch {
      // Ignore Web Audio errors if blocked by browser autoplay policy
    }
  };

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('mousedown', onMouseDown);
    return () => window.removeEventListener('mousedown', onMouseDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => searchInputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const filteredCountries = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRY_OPTIONS;
    return COUNTRY_OPTIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.dial.includes(q) ||
        c.iso.toLowerCase().includes(q)
    );
  }, [query]);

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length !== 1) return;

    const isDigit = /^\d$/.test(e.key);
    const input = e.currentTarget;
    const hasSelection = (input.selectionEnd ?? 0) > (input.selectionStart ?? 0);

    if (!isDigit) {
      e.preventDefault();
      triggerLimitError();
      return;
    }

    if (phoneNumber.length >= selectedCountry.maxDigits && !hasSelection) {
      e.preventDefault();
      triggerLimitError();
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div
        className={`flex items-stretch rounded-xl border bg-[#f4f4f7]/60 focus-within:bg-white transition-colors ${
          limitError
            ? 'border-red-400 ring-2 ring-red-200/80'
            : 'border-neutral-200 focus-within:border-[#7565f5]'
        }`}
      >
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Select country code"
          aria-expanded={open}
          className="inline-flex items-center space-x-1.5 px-2.5 py-2 border-r border-neutral-200 text-xs font-semibold text-[#141416] hover:bg-neutral-100/80 rounded-l-xl cursor-pointer shrink-0"
        >
          <CountryFlag iso={selectedCountry.iso} />
          <span className="font-mono-code text-xs font-bold">{selectedCountry.dial}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-neutral-500 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>

        <input
          type="tel"
          inputMode="numeric"
          required
          maxLength={selectedCountry.maxDigits}
          value={phoneNumber}
          onKeyDown={handlePhoneKeyDown}
          onPaste={(e) => {
            const pastedDigits = e.clipboardData.getData('text').replace(/\D/g, '');
            if (pastedDigits.length > selectedCountry.maxDigits) {
              triggerLimitError();
            }
          }}
          onChange={(e) => {
            const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, selectedCountry.maxDigits);
            onChangePhoneNumber(digitsOnly);
          }}
          placeholder={selectedCountry.example}
          className="w-full bg-transparent px-3 py-2 text-sm text-[#141416] focus:outline-none rounded-r-xl tabular-nums"
        />
      </div>

      {open && (
        <div className="absolute left-0 right-0 sm:w-72 top-full mt-1.5 z-50 rounded-xl bg-white border border-neutral-200 shadow-xl shadow-black/10 overflow-hidden">
          <div className="p-2 border-b border-neutral-100 bg-[#f4f4f7]/60 flex items-center space-x-2">
            <Search className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or +code..."
              className="w-full bg-transparent text-xs text-[#141416] focus:outline-none"
            />
          </div>

          <ul className="max-h-48 overflow-y-auto divide-y divide-neutral-100/80 py-1">
            {filteredCountries.length === 0 ? (
              <li className="px-3 py-2.5 text-xs text-neutral-500 text-center">
                No country found
              </li>
            ) : (
              filteredCountries.map((country) => {
                const isSelected =
                  country.iso === selectedCountry.iso && country.dial === selectedCountry.dial;
                return (
                  <li key={`${country.iso}-${country.dial}`}>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectCountry(country);
                        if (phoneNumber.length > country.maxDigits) {
                          onChangePhoneNumber(phoneNumber.slice(0, country.maxDigits));
                        }
                        setOpen(false);
                      }}
                      className={`w-full px-3 py-2 text-left flex items-center justify-between text-xs hover:bg-[#f4f3ff] transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#f4f3ff] font-bold text-[#6b5ce7]' : 'text-[#141416]'
                      }`}
                    >
                      <span className="flex items-center space-x-2 min-w-0 pr-2">
                        <CountryFlag iso={country.iso} />
                        <span className="truncate">{country.name}</span>
                      </span>
                      <span className="font-mono-code text-[11px] text-neutral-500 shrink-0">
                        {country.dial}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
};
