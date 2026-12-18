import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  getAllRegisteredOrganizations,
  type OrganizationRecord,
} from '../data/indianOrganizations';

interface CompanyOrganizationFieldProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export const CompanyOrganizationField: React.FC<CompanyOrganizationFieldProps> = ({
  value,
  onChange,
  required = false,
}) => {
  const [focused, setFocused] = useState(false);
  const [records, setRecords] = useState<OrganizationRecord[]>(() =>
    getAllRegisteredOrganizations()
  );
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRecords(getAllRegisteredOrganizations());
  }, [focused]);

  useEffect(() => {
    if (!focused) return;
    const onMouseDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    window.addEventListener('mousedown', onMouseDown);
    return () => window.removeEventListener('mousedown', onMouseDown);
  }, [focused]);

  const trimmed = value.trim().toLowerCase();

  const suggestions = useMemo(() => {
    if (!trimmed) return [];
    const matches = records.filter((org) => org.name.toLowerCase().includes(trimmed));
    matches.sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(trimmed) ? 0 : 1;
      const bStarts = b.name.toLowerCase().startsWith(trimmed) ? 0 : 1;
      return aStarts - bStarts;
    });
    return matches.slice(0, 8);
  }, [records, trimmed]);

  const exactSelected =
    trimmed.length > 0 &&
    suggestions.length === 1 &&
    suggestions[0].name.toLowerCase() === trimmed;

  const showSuggestions = focused && trimmed.length > 0 && suggestions.length > 0 && !exactSelected;

  return (
    <div ref={wrapperRef} className="relative">
      <input
        type="text"
        required={required}
        value={value}
        onFocus={() => setFocused(true)}
        onChange={(e) => {
          onChange(e.target.value);
          setFocused(true);
        }}
        placeholder="Company or organization"
        autoComplete="organization"
        className="w-full rounded-xl border border-neutral-200 bg-[#f4f4f7]/60 px-3 py-2 text-sm text-[#141416] focus:border-[#7565f5] focus:bg-white focus:outline-none transition-colors"
      />

      {showSuggestions && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 top-full mt-1.5 z-50 max-h-48 overflow-y-auto rounded-xl bg-white border border-neutral-200 shadow-xl shadow-black/10 divide-y divide-neutral-100/80 py-1"
        >
          {suggestions.map((org) => (
            <li key={org.id} role="option" aria-selected={false}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(org.name);
                  setFocused(false);
                }}
                className="w-full px-3 py-2 text-left text-xs font-medium text-[#141416] hover:bg-[#f4f3ff] hover:text-[#6b5ce7] transition-colors cursor-pointer truncate"
              >
                {org.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
