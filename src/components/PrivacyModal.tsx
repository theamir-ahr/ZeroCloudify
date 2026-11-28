import React from 'react';
import { X, ShieldCheck, Lock, Eye, Cookie, Globe, ExternalLink, Mail } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenContact: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose, onOpenContact }) => {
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
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Privacy <span className="text-emerald-600">Policy</span>
              </h2>
              <p className="text-xs text-slate-500">
                Last Updated: November 2026 • Full Google AdSense & GDPR Compliance
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer active:scale-95"
            aria-label="Close Privacy Modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Highlight Callout */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 text-xs sm:text-sm text-emerald-950 leading-relaxed">
          <strong>Summary Guarantee:</strong> ZeroCloudify operates on a revolutionary <strong>Zero-Upload, 100% Client-Side Architecture</strong>. 
          When you convert a document, image, audio, or video, <strong>zero bytes of your file contents are uploaded to any server</strong>. 
          The entire conversion runs locally inside your device&apos;s browser memory (RAM) using WebAssembly and Web Workers.
        </div>

        {/* Detailed Sections */}
        <div className="space-y-5 text-xs sm:text-sm text-slate-600 leading-relaxed">
          {/* Section 1 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-600" />
              1. Information We Do NOT Collect (Zero-Upload Guarantee)
            </h3>
            <p>
              Unlike legacy online conversion tools, ZeroCloudify does NOT upload, store, inspect, copy, or retain any 
              of the files you select or drag into the application. All file ingestion, format decoding, metadata parsing, 
              and transcoding operations occur strictly on your personal device within your web browser sandbox. Once you close 
              or refresh your browser tab, all temporary in-memory buffers are immediately erased by the browser garbage collector.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Cookie className="h-4 w-4 text-emerald-600" />
              2. Cookies and Advertising Partners (Google AdSense & Adsterra)
            </h3>
            <p>
              To keep ZeroCloudify 100% free and unlimited for users across the globe without charging fees or requiring accounts, 
              we work with reputable third-party advertising networks, primarily <strong>Google AdSense</strong> and <strong>Adsterra</strong>.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-700">
              <li>
                <strong>Third-Party Vendor Cookies:</strong> Third-party vendors, including Google, use cookies to serve ads 
                based on a user&apos;s prior visits to this website or other websites on the internet.
              </li>
              <li>
                <strong>Google DoubleClick / Advertising Cookies:</strong> Google&apos;s use of advertising cookies enables it 
                and its partners to serve ads to users based on their visits to our site and/or other sites on the Internet.
              </li>
              <li>
                <strong>Opt-Out of Personalized Advertising:</strong> Users may opt out of personalized advertising at any time by visiting 
                Google Ad Settings at{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-semibold underline inline-flex items-center gap-0.5"
                >
                  adssettings.google.com <ExternalLink className="h-3 w-3" />
                </a>. Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
                <a
                  href="https://www.aboutads.info/choices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-semibold underline inline-flex items-center gap-0.5"
                >
                  www.aboutads.info <ExternalLink className="h-3 w-3" />
                </a>.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Eye className="h-4 w-4 text-emerald-600" />
              3. Web Storage & Local Browser Data
            </h3>
            <p>
              ZeroCloudify uses your browser&apos;s native <code>localStorage</code> purely to remember your preferred converter settings 
              (such as default image quality, PDF orientation, or audio bitrate). No tracking tokens, biometric hashes, or user identities 
              are stored in local storage, and this data is never transmitted to any external analytics database.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Globe className="h-4 w-4 text-emerald-600" />
              4. GDPR (General Data Protection Regulation) Compliance
            </h3>
            <p>
              For users located in the European Economic Area (EEA) and the United Kingdom: Because ZeroCloudify does not collect, 
              store, or process personal data or uploaded file contents on any server, we embody the core GDPR principle of 
              <strong>Data Protection by Design and by Default</strong> (Article 25). You maintain complete sovereignty over your data at all times.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              5. CCPA / CPRA Notice (California Consumer Privacy Act)
            </h3>
            <p>
              Under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), California residents have the 
              right to know what personal information is collected, disclosed, or sold. <strong>ZeroCloudify does NOT sell your personal information</strong>. 
              We do not exchange user personal information for monetary or other valuable consideration.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Lock className="h-4 w-4 text-emerald-600" />
              6. Children&apos;s Privacy (COPPA)
            </h3>
            <p>
              ZeroCloudify does not knowingly collect or solicit any personal information from children under the age of 13. 
              Our utility service is designed to be safe, privacy-preserving, and suitable for the general public.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-600" />
              7. Data Protection Officer & Contact
            </h3>
            <p>
              If you have any questions, concerns, or requests regarding this Privacy Policy or our client-side privacy architecture, 
              please contact our Data Protection team at{' '}
              <a href="mailto:ahredoy420@gmail.com" className="text-emerald-700 font-semibold underline">
                ahredoy420@gmail.com
              </a>.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs text-slate-500">
            Compliant with Google AdSense Publisher Policies & IAB Transparency Framework.
          </span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto rounded-xl bg-slate-900 px-5 py-2 text-xs font-bold text-white hover:bg-slate-800 transition cursor-pointer"
          >
            I Understand & Agree
          </button>
        </div>
      </div>
    </div>
  );
};
