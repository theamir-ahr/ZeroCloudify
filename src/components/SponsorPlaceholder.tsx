import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';

export const SponsorPlaceholder: React.FC = () => {
  return (
    <aside
      aria-label="Sponsor Placement"
      className="w-full max-w-4xl mx-auto my-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300"
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900">Privacy First Hosting & Infrastructure</span>
              <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[10px] text-slate-600 uppercase font-mono font-semibold">
                Sponsor Spotlight
              </span>
            </div>
            <p className="text-slate-500 text-[11px]">
              Supporting open-source, client-side WebAssembly tools with zero telemetry tracking.
            </p>
          </div>
        </div>

        <a
          href="#offline-guarantee"
          onClick={(e) => {
            e.preventDefault();
          }}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-semibold text-slate-700 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 transition whitespace-nowrap cursor-pointer"
        >
          <span>Learn More</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </aside>
  );
};
