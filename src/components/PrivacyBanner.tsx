import React from 'react';
import { ShieldCheck, Lock, ChevronRight, WifiOff } from 'lucide-react';

interface PrivacyBannerProps {
  onOpenOfflineTest: () => void;
}

export const PrivacyBanner: React.FC<PrivacyBannerProps> = ({ onOpenOfflineTest }) => {
  return (
    <>
      {/* Mobile-Optimized Compact Privacy Card (Fresh, Clean, Zero Friction) */}
      <section className="sm:hidden relative overflow-hidden rounded-2xl border border-emerald-200/90 bg-gradient-to-br from-emerald-50 via-teal-50 to-white p-3.5 shadow-xs">
        <div className="flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
              <Lock className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-extrabold text-slate-900 tracking-tight">100% Local In-Memory</span>
                <span className="text-[10px] text-emerald-700 font-semibold">• 0B Cloud</span>
              </div>
              <p className="text-[11px] text-slate-600 truncate mt-0.5">
                Files never leave your phone. Zero server uploads.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenOfflineTest}
            className="shrink-0 flex items-center gap-1 rounded-xl bg-white border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-800 shadow-xs active:scale-95 transition cursor-pointer"
          >
            <span>Test Offline</span>
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>
      </section>

      {/* Desktop Rich Value Proposition Banner */}
      <section className="hidden sm:block relative overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50/90 via-teal-50/70 to-emerald-50/90 p-6 md:p-7 shadow-xs">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          {/* Core Value Proposition Statement */}
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-300 bg-white px-3 py-1 text-xs font-bold text-emerald-800 shadow-xs">
              <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span>100% Free & Unlimited • Zero Paywalls • No Signups</span>
            </div>

            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Your files never leave your device. <br className="hidden sm:inline" />
              <span className="text-emerald-700">Processing is 100% local and secure.</span>
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Zero cloud uploads. Zero remote logging. We execute all file parsing, audio transcoding, document rendering, and image scaling directly inside your browser’s isolated client-side sandbox.
            </p>
          </div>

          {/* Action Callout & Guarantee Metrics */}
          <div className="flex flex-col items-stretch md:items-end gap-2.5 w-full md:w-auto shrink-0">
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-200 bg-white px-4 py-2.5 shadow-xs">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 shrink-0">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="text-left">
                <div className="text-xs font-bold text-slate-900">Zero Cloud Uploads</div>
                <div className="text-[11px] text-slate-500">100% In-Memory RAM</div>
              </div>
            </div>

            <button
              onClick={onOpenOfflineTest}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-emerald-700 transition cursor-pointer active:scale-95"
            >
              <span>Verify Offline Isolation</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
