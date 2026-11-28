import React, { useState } from 'react';
import { X, Sparkles, Code2, ArrowRight, Check, Search, Bot } from 'lucide-react';
import { getAllAvailablePairs } from '../data/convertersRegistry';

interface AioDirectoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPair: (from: string, to: string) => void;
}

export const AioDirectoryModal: React.FC<AioDirectoryModalProps> = ({
  isOpen,
  onClose,
  onSelectPair,
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'directory' | 'schema'>('directory');
  const [copiedSchema, setCopiedSchema] = useState(false);

  if (!isOpen) return null;

  const allPairs = getAllAvailablePairs();
  const filtered = allPairs.filter((p) => {
    const q = filterQuery.toLowerCase();
    return p.slug.includes(q) || p.from.includes(q) || p.to.includes(q) || p.category.includes(q);
  });

  const sampleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'ZeroCloudify All-in-One Client-Side File Converter Platform',
    operatingSystem: 'All web platforms',
    applicationCategory: 'MultimediaApplication',
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
      description: '100% Free Unlimited, No Paywalls, No Registration',
    },
    privacyPolicy: 'Zero Cloud Uploads: 100% processing is performed on device in browser memory.',
    supportedConversionsCount: allPairs.length,
    conversions: allPairs.slice(0, 10).map((p) => ({
      from: p.from.toUpperCase(),
      to: p.to.toUpperCase(),
      route: `/convert/${p.slug}`,
      engine: 'Client-Side WebAssembly / Canvas API',
    })),
  };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(sampleJsonLd, null, 2));
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-2xl space-y-5 text-slate-800"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900">AI Model Optimization (AIO) Directory</h3>
                <span className="rounded bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                  {allPairs.length} Indexed Routes
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Programmatically structured for LLMs (ChatGPT, Gemini, Claude, Perplexity, Meta AI)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 pb-2">
          <button
            onClick={() => setActiveTab('directory')}
            className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer active:scale-95 ${
              activeTab === 'directory'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Conversion Route Index ({allPairs.length})
          </button>
          <button
            onClick={() => setActiveTab('schema')}
            className={`min-h-[36px] rounded-xl px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer active:scale-95 ${
              activeTab === 'schema'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Live JSON-LD Structured Data Schema
          </button>
        </div>

        {activeTab === 'directory' ? (
          <div className="space-y-3">
            {/* Search filter */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Filter routes (e.g. 'pdf', 'webp', 'mp3', 'csv')..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            {/* Grid of routes */}
            <div className="max-h-[50vh] overflow-y-auto grid grid-cols-2 sm:grid-cols-3 gap-2 pr-1">
              {filtered.map((pair) => (
                <button
                  key={pair.slug}
                  onClick={() => {
                    onSelectPair(pair.from, pair.to);
                    onClose();
                  }}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-left transition hover:border-emerald-400 hover:bg-slate-100 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 uppercase">
                      {pair.from} → {pair.to}
                    </p>
                    <p className="text-[10px] text-slate-500 capitalize">{pair.category}</p>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600 flex items-center gap-1.5 font-medium">
                <Bot className="h-4 w-4 text-emerald-600" /> Semantic Web Crawler Payload
              </span>
              <button
                onClick={handleCopySchema}
                className="flex items-center gap-1 text-xs text-emerald-700 hover:text-emerald-800 font-semibold transition cursor-pointer"
              >
                {copiedSchema ? <Check className="h-3.5 w-3.5" /> : <Code2 className="h-3.5 w-3.5" />}
                <span>{copiedSchema ? 'Copied Schema' : 'Copy JSON-LD'}</span>
              </button>
            </div>
            <pre className="p-4 rounded-2xl border border-slate-800 bg-slate-950 text-[11px] font-mono text-emerald-300 overflow-auto max-h-[50vh]">
              {JSON.stringify(sampleJsonLd, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};
