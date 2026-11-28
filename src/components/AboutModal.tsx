import React from 'react';
import { X, ShieldCheck, Cpu, Zap, Lock, Globe, Heart, ArrowRight } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose, onOpenContact }) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-2xl space-y-6 text-slate-800"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                About Zero<span className="text-emerald-600">Cloudify</span>
              </h2>
              <p className="text-xs text-slate-500">
                The 100% Client-Side Universal File Transformation Engine
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer active:scale-95"
            aria-label="Close About Modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mission Statement */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 sm:p-5">
            <h3 className="text-sm font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-600" />
              Our Core Mission: Zero Cloud Uploads
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-emerald-900 leading-relaxed">
              Traditional online converters force users to upload confidential documents, private family photos, 
              medical scans, and copyrighted audio to third-party servers. They harvest user metadata, impose 2-file 
              daily paywalls, and create severe privacy risks. <strong>ZeroCloudify</strong> was engineered to solve 
              this fundamentally: <strong>0 bytes of your files ever touch any remote server</strong>. Every conversion 
              is executed 100% in your device&apos;s local browser memory.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-xs border border-slate-200">
                <Lock className="h-4 w-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">Absolute Privacy</h4>
              <p className="text-xs text-slate-600 leading-normal">
                Compliant with strict HIPAA, GDPR, and enterprise confidentiality policies because data never leaves RAM.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-teal-600 shadow-xs border border-slate-200">
                <Cpu className="h-4 w-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">Modern WASM Engine</h4>
              <p className="text-xs text-slate-600 leading-normal">
                Leverages WebAssembly, HTML5 Canvas, Web Audio API, and multi-threaded Web Workers for near-instant execution.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-blue-600 shadow-xs border border-slate-200">
                <Zap className="h-4 w-4" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">Unlimited & Free</h4>
              <p className="text-xs text-slate-600 leading-normal">
                No credit cards, no login hurdles, no wait timers, and no artificial limits on file conversions or batch downloads.
              </p>
            </div>
          </div>

          {/* Architecture Story */}
          <div className="space-y-3 pt-2">
            <h3 className="text-sm font-bold text-slate-900">How It Works Under the Hood</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              When you drop a file onto ZeroCloudify, your browser spawns a dedicated client-side Web Worker. 
              The worker loads pure JavaScript and WebAssembly binary modules directly from your browser&apos;s cache. 
              It transcodes audio via PCM decoders, parses documents with native DOM/ZIP engines, and transforms images 
              using high-precision Canvas filters. Once completed, a direct in-memory <code>blob:</code> URL is generated 
              for immediate local download.
            </p>
          </div>

          {/* Team & Integrity */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900">Built for the Global Web Community</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              ZeroCloudify is independently maintained and funded transparently through standard non-intrusive 
              display advertising (such as Google AdSense). We believe essential productivity tools should be 
              universally accessible to students, freelancers, businesses, and privacy-conscious users worldwide.
            </p>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-500 flex items-center gap-1.5">
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            Crafted for speed, privacy, and zero server carbon emissions.
          </span>
          <button
            onClick={() => {
              onClose();
              onOpenContact();
            }}
            className="flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 transition cursor-pointer active:scale-95"
          >
            <span>Have Questions? Contact Us</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
