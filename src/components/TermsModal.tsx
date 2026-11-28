import React from 'react';
import { X, Scale, FileText, CheckCircle2, AlertTriangle, ShieldCheck, Mail } from 'lucide-react';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const TermsModal: React.FC<TermsModalProps> = ({ isOpen, onClose, onOpenContact }) => {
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
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-800 border border-slate-200">
              <Scale className="h-6 w-6 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Terms and <span className="text-emerald-600">Conditions</span>
              </h2>
              <p className="text-xs text-slate-500">
                Effective Date: November 2026 • Please read these terms carefully before using ZeroCloudify
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer active:scale-95"
            aria-label="Close Terms Modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <FileText className="h-4 w-4 text-emerald-600" />
              1. Acceptance of Terms
            </h3>
            <p>
              By accessing, browsing, or using ZeroCloudify (&quot;the Service&quot;), you acknowledge that you have read, understood, 
              and agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, 
              please refrain from using the Service.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              2. Description of Service & Zero-Server Hosting
            </h3>
            <p>
              ZeroCloudify provides an automated, browser-based, client-side file conversion utility. The Service utilizes 
              client-side WebAssembly, Web Audio API, Canvas, and Web Workers executing exclusively on the user&apos;s local 
              hardware. ZeroCloudify does not host, upload, or transmit your files to any remote server or database.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Scale className="h-4 w-4 text-emerald-600" />
              3. User Intellectual Property & File Ownership
            </h3>
            <p>
              <strong>You retain 100% of all rights, title, and intellectual property ownership</strong> in and to any files you process 
              using ZeroCloudify. ZeroCloudify claims zero ownership, license, or copyright interest in your original files or the 
              resulting converted outputs. You represent and warrant that you possess all legal rights or permissions necessary to convert 
              the files you process.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              4. Prohibited Uses
            </h3>
            <p>
              You agree not to use ZeroCloudify to:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-700">
              <li>Violate any applicable local, state, national, or international copyright laws or regulations.</li>
              <li>Attempt to decompile, reverse-engineer, or inject malicious code through local browser memory exploits.</li>
              <li>Employ automated scraping bots, click farms, or automated query floods that interfere with legitimate website operations or advertising networks.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Scale className="h-4 w-4 text-emerald-600" />
              5. Disclaimer of Warranties
            </h3>
            <p>
              THE SERVICE IS PROVIDED ON AN &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; BASIS WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS 
              OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR 
              NON-INFRINGEMENT. BECAUSE CONVERSIONS OCCUR DIRECTLY ON YOUR CLIENT DEVICE, CONVERSION SPEED AND PERFORMANCE DEPEND UPON 
              YOUR BROWSER COMPATIBILITY AND AVAILABLE SYSTEM MEMORY (RAM).
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Scale className="h-4 w-4 text-emerald-600" />
              6. Limitation of Liability
            </h3>
            <p>
              IN NO EVENT SHALL ZEROCLOUDIFY, ITS MAINTAINERS, OR AFFILIATES BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, 
              SPECIAL, CONSEQUENTIAL, OR EXEMPLARY DAMAGES ARISING OUT OF THE USE OF OR INABILITY TO USE THE SERVICE, INCLUDING BUT 
              NOT LIMITED TO LOSS OF DATA, FILE CORRUPTION, OR BUSINESS INTERRUPTION. ALWAYS MAINTAIN ORIGINAL COPIES OF YOUR FILES.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-600" />
              7. Contact & Notices
            </h3>
            <p>
              For any legal notices, inquiries regarding these Terms, or copyright concerns, please reach out to{' '}
              <a href="mailto:ahredoy420@gmail.com" className="text-emerald-700 font-semibold underline">
                ahredoy420@gmail.com
              </a>.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-500">
            ZeroCloudify Terms of Service • Built with integrity and transparent client-side execution.
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition cursor-pointer"
          >
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};
