import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, X, Sparkles, Image as ImageIcon, Music, FileText, Video, Database } from 'lucide-react';
import { POPULAR_CONVERSION_PAIRS, SUPPORTED_FORMATS, getAllAvailablePairs } from '../data/convertersRegistry';
import { ConversionPair, FileCategory } from '../types';

interface InstantSearchProps {
  onSelectPair: (from: string, to: string) => void;
  currentFrom: string;
  currentTo: string;
}

export const InstantSearch: React.FC<InstantSearchProps> = ({
  onSelectPair,
  currentFrom,
  currentTo,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicked/touched outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent | TouchEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const allPairs = getAllAvailablePairs();

  // Search filter logic
  const filteredPairs = allPairs.filter((pair) => {
    const q = query.toLowerCase().trim();
    const matchesCategory = categoryFilter === 'all' || pair.category === categoryFilter;

    if (!matchesCategory) return false;

    if (selectedFormat) {
      const matchesFormat = pair.from === selectedFormat || pair.to === selectedFormat;
      if (!matchesFormat) return false;
    }

    if (!q) return true;

    const fromLabel = SUPPORTED_FORMATS[pair.from]?.label || pair.from;
    const toLabel = SUPPORTED_FORMATS[pair.to]?.label || pair.to;

    const fromMatch = pair.from.toLowerCase().includes(q) || fromLabel.toLowerCase().includes(q);
    const toMatch = pair.to.toLowerCase().includes(q) || toLabel.toLowerCase().includes(q);
    const slugMatch = pair.slug.toLowerCase().includes(q);
    const naturalMatch = `${pair.from} to ${pair.to}`.toLowerCase().includes(q);

    return fromMatch || toMatch || slugMatch || naturalMatch;
  });

  const categories: { key: string; label: string; icon: any }[] = [
    { key: 'all', label: 'All Formats', icon: Sparkles },
    { key: 'image', label: 'Images', icon: ImageIcon },
    { key: 'document', label: 'Documents', icon: FileText },
    { key: 'audio', label: 'Audio', icon: Music },
    { key: 'video', label: 'Video', icon: Video },
    { key: 'data', label: 'Data', icon: Database },
  ];

  // List of formats matching active category
  const availableFormats = Object.entries(SUPPORTED_FORMATS).filter(([_, meta]) => {
    return categoryFilter === 'all' || meta.category === categoryFilter;
  });

  const handlePick = (from: string, to: string) => {
    onSelectPair(from, to);
    setIsOpen(false);
    setQuery('');
    setSelectedFormat(null);
  };

  return (
    <div id="search-section" ref={wrapperRef} className="relative w-full max-w-4xl mx-auto space-y-2.5 sm:space-y-3">
      {/* Search Input Bar */}
      <div className="relative flex items-center rounded-2xl border border-slate-300 bg-white px-3.5 sm:px-4 py-2.5 sm:py-3 shadow-xs transition-all focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20">
        <Search className="h-5 w-5 text-slate-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search 120+ converters (e.g. 'PDF to Word', 'PNG to WebP')..."
          className="w-full bg-transparent px-2.5 sm:px-3 text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
        />

        {query ? (
          <button
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md font-mono">
            <span>Instant Route</span>
          </div>
        )}
      </div>

      {/* Category Filter Pills (Touch-Friendly Ergonomics) */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap px-0.5 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = categoryFilter === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => {
                if (cat.key === 'all') {
                  if (selectedFormat !== null || query !== '' || categoryFilter !== 'all') {
                    setCategoryFilter('all');
                    setSelectedFormat(null);
                    setQuery('');
                    setIsOpen(true);
                  } else {
                    setIsOpen(!isOpen);
                  }
                } else if (categoryFilter === cat.key && isOpen && !selectedFormat) {
                  setIsOpen(false);
                } else {
                  setCategoryFilter(cat.key);
                  setSelectedFormat(null);
                  setIsOpen(true);
                }
              }}
              className={`flex shrink-0 min-h-[38px] sm:min-h-[32px] items-center gap-1.5 rounded-xl px-3 sm:px-3.5 py-1.5 text-xs font-bold transition cursor-pointer active:scale-95 ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Instant Dropdown Results */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1.5 max-h-[75vh] sm:max-h-[32rem] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xl space-y-3">
          {/* Top Bar for Mobile Cleanliness */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
              {categoryFilter === 'all'
                ? `Supported Formats (${availableFormats.length})`
                : `${categories.find((c) => c.key === categoryFilter)?.label} Formats (${availableFormats.length})`}
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-slate-500 font-bold px-2 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg active:scale-95 transition cursor-pointer"
            >
              Done
            </button>
          </div>

          {/* Supported Formats Cloud / Selector */}
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-2.5">
            {selectedFormat && (
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-bold text-emerald-800">
                  Filtering for: <strong className="uppercase">{selectedFormat}</strong>
                </span>
                <button
                  onClick={() => setSelectedFormat(null)}
                  className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 cursor-pointer flex items-center gap-1"
                >
                  <X className="h-3 w-3" />
                  <span>Show All Formats</span>
                </button>
              </div>
            )}

            {/* Display all formats clearly */}
            <div className="flex flex-wrap gap-1.5 max-h-36 sm:max-h-none overflow-y-auto pr-1">
              {availableFormats.map(([ext, meta]) => {
                const isSelected = selectedFormat === ext;
                const targetCount = meta.supportedTargets.length;
                return (
                  <button
                    key={ext}
                    onClick={() => setSelectedFormat(isSelected ? null : ext)}
                    className={`flex min-h-[34px] sm:min-h-[30px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition cursor-pointer active:scale-95 ${
                      isSelected
                        ? 'bg-emerald-600 text-white shadow-xs font-bold'
                        : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900'
                    }`}
                    title={`${meta.label} → ${targetCount} target formats`}
                  >
                    <span className="font-bold uppercase">{ext}</span>
                    <span className={`text-[10px] ${isSelected ? 'text-emerald-100' : 'text-slate-500'}`}>
                      {targetCount}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conversion Routes List */}
          <div>
            <div className="px-1 py-1 text-[11px] font-bold text-slate-600 uppercase tracking-wider flex justify-between items-center mb-1.5">
              <span>
                {selectedFormat
                  ? `Routes for ${selectedFormat.toUpperCase()}`
                  : 'Available Conversion Routes'}
              </span>
              <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full font-mono text-[10px]">
                {filteredPairs.length} Ready
              </span>
            </div>

            {filteredPairs.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-500">
                No direct preset for &quot;{query || selectedFormat}&quot;. You can still select your format above and drop your file!
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-60 sm:max-h-72 overflow-y-auto pr-1">
                {filteredPairs.map((pair) => {
                  const isCurrent = pair.from === currentFrom && pair.to === currentTo;
                  return (
                    <button
                      key={pair.slug}
                      onClick={() => handlePick(pair.from, pair.to)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2 text-left text-xs transition cursor-pointer active:scale-98 ${
                        isCurrent
                          ? 'border border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold'
                          : 'border border-slate-100 hover:border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-extrabold uppercase text-slate-900">{pair.from}</span>
                          <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
                          <span className="font-extrabold uppercase text-emerald-700">{pair.to}</span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">
                          {SUPPORTED_FORMATS[pair.from]?.label || pair.from.toUpperCase()} to{' '}
                          {SUPPORTED_FORMATS[pair.to]?.label || pair.to.toUpperCase()}
                        </p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600 capitalize shrink-0 ml-2">
                        {pair.category}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
