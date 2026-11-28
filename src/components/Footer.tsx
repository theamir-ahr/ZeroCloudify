import React from 'react';
import { ShieldCheck, Lock, Cpu } from 'lucide-react';

interface FooterProps {
  onSelectPair: (from: string, to: string) => void;
  onOpenOfflineTest: () => void;
  onOpenAioDirectory: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectPair,
  onOpenOfflineTest,
  onOpenAioDirectory,
  onOpenAbout,
  onOpenContact,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 mt-20 shadow-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand & Manifesto */}
          <div className="sm:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-xs shadow-md">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-slate-900 tracking-tight">
                Zero<span className="text-emerald-600">Cloudify</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
              ZeroCloudify is the 100% client-side file conversion platform engineered for 
              zero paywalls, zero signups, and uncompromising data privacy. Your files are processed 
              locally in device memory and never transmitted to any external cloud server.
            </p>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
              <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
                <Lock className="h-3 w-3 text-emerald-600" />
                <span>0 Bytes to Cloud</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1">
                <Cpu className="h-3 w-3 text-teal-600" />
                <span>WASM & Web Workers</span>
              </div>
              <button
                onClick={onOpenOfflineTest}
                className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-emerald-800 hover:bg-emerald-100 transition cursor-pointer font-medium"
              >
                <span>Verify Offline</span>
              </button>
            </div>
          </div>

          {/* Popular Converters */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Top Converters</h4>
            <ul className="space-y-2 text-xs">
              {[
                ['pdf', 'docx', 'PDF to Word (DOCX)'],
                ['png', 'webp', 'PNG to WebP'],
                ['mp4', 'mp3', 'MP4 to MP3 Audio'],
                ['webp', 'jpg', 'WebP to JPG'],
                ['docx', 'pdf', 'Word to PDF'],
                ['csv', 'json', 'CSV to JSON'],
              ].map(([from, to, label]) => (
                <li key={`${from}-${to}`}>
                  <button
                    onClick={() => onSelectPair(from, to)}
                    className="hover:text-emerald-700 transition cursor-pointer text-left"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Architecture & Specs */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Architecture</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-slate-700 font-medium">Web Workers (3 Threads)</span>
              </li>
              <li>
                <span className="text-slate-700 font-medium">In-Browser WASM / Canvas</span>
              </li>
              <li>
                <span className="text-slate-700 font-medium">Memory-Safe Pipeline</span>
              </li>
              <li>
                <button
                  onClick={onOpenAioDirectory}
                  className="hover:text-emerald-700 transition cursor-pointer text-left"
                >
                  AI Model Optimization (AIO)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenOfflineTest}
                  className="hover:text-emerald-700 transition cursor-pointer text-left"
                >
                  Local Sandbox Diagnostics
                </button>
              </li>
            </ul>
          </div>

          {/* Mandatory Company & Legal Pages (Google AdSense & Adsterra Compliance) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Company & Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onOpenAbout}
                  className="hover:text-emerald-700 transition cursor-pointer font-medium text-left"
                >
                  About Us & Mission
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenContact}
                  className="hover:text-emerald-700 transition cursor-pointer font-medium text-left"
                >
                  Contact Us & Support
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenPrivacy}
                  className="hover:text-emerald-700 transition cursor-pointer font-medium text-left"
                >
                  Privacy Policy (AdSense)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenTerms}
                  className="hover:text-emerald-700 transition cursor-pointer font-medium text-left"
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-slate-500">
          <div className="space-y-1 text-center sm:text-left">
            <p>© {new Date().getFullYear()} ZeroCloudify. Built for complete privacy and unrestricted utility.</p>
            <p className="text-[11px] text-slate-400">
              Direct Contact:{' '}
              <a href="mailto:ahredoy420@gmail.com" className="hover:underline text-slate-500 font-medium">
                ahredoy420@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button onClick={onOpenAbout} className="hover:text-slate-700 transition cursor-pointer">
              About
            </button>
            <span>•</span>
            <button onClick={onOpenContact} className="hover:text-slate-700 transition cursor-pointer">
              Contact
            </button>
            <span>•</span>
            <button onClick={onOpenPrivacy} className="hover:text-slate-700 transition cursor-pointer">
              Privacy Policy
            </button>
            <span>•</span>
            <button onClick={onOpenTerms} className="hover:text-slate-700 transition cursor-pointer">
              Terms of Service
            </button>
            <span>•</span>
            <span className="text-emerald-700 font-semibold">HIPAA & GDPR (Zero-Data Transfer)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
