import React from 'react';
import {
  X,
  Settings,
  WifiOff,
  Sparkles,
  Info,
  Mail,
  ShieldCheck,
  Scale,
  ChevronRight,
  Lock,
} from 'lucide-react';

interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSettings: () => void;
  onOpenOfflineTest: () => void;
  onOpenAioDirectory: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
}

export const MobileMenuDrawer: React.FC<MobileMenuDrawerProps> = ({
  isOpen,
  onClose,
  onOpenSettings,
  onOpenOfflineTest,
  onOpenAioDirectory,
  onOpenAbout,
  onOpenContact,
  onOpenPrivacy,
  onOpenTerms,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-h-[85vh] overflow-y-auto rounded-t-3xl border-t border-slate-200 bg-white p-5 shadow-2xl space-y-5 text-slate-800 animate-in slide-in-from-bottom duration-250 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))]"
      >
        {/* Grab Handle */}
        <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto -mt-1" />

        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-bold text-xs shadow-md">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <span className="text-base font-bold text-slate-900">
                Zero<span className="text-emerald-600">Cloudify</span>
              </span>
              <p className="text-[11px] text-slate-500">100% In-Browser RAM Engine</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:text-slate-800 active:scale-95 transition cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tools & Diagnostics Section */}
        <div className="space-y-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
            Engine & Tools
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenSettings();
              }}
              className="flex flex-col items-start gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left hover:bg-slate-100 active:scale-98 transition cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-slate-700 shadow-xs border border-slate-200">
                <Settings className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">Settings</span>
                <span className="text-[10px] text-slate-500">Quality & Audio</span>
              </div>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenOfflineTest();
              }}
              className="flex flex-col items-start gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3 text-left hover:bg-emerald-100/70 active:scale-98 transition cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-xs">
                <WifiOff className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-emerald-950">Verify Offline</span>
                <span className="text-[10px] text-emerald-700">0B Server Test</span>
              </div>
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenAioDirectory();
              }}
              className="flex flex-col items-start gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 text-left hover:bg-slate-100 active:scale-98 transition cursor-pointer"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-teal-600 shadow-xs border border-slate-200">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-900">AIO Schema</span>
                <span className="text-[10px] text-slate-500">120+ Routes</span>
              </div>
            </button>
          </div>
        </div>

        {/* Company & Legal Section */}
        <div className="space-y-1.5 pt-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1">
            Company & Transparency
          </span>
          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden shadow-xs">
            <button
              onClick={() => {
                onClose();
                onOpenAbout();
              }}
              className="w-full flex items-center justify-between p-3.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Info className="h-4 w-4 text-emerald-600" />
                <span>About Us & Mission</span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="w-full flex items-center justify-between p-3.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-teal-600" />
                <span>Contact Us & Support</span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenPrivacy();
              }}
              className="w-full flex items-center justify-between p-3.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-blue-600" />
                <span>Privacy Policy (Zero-Upload Guarantee)</span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>

            <button
              onClick={() => {
                onClose();
                onOpenTerms();
              }}
              className="w-full flex items-center justify-between p-3.5 text-left text-xs font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 transition cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Scale className="h-4 w-4 text-slate-600" />
                <span>Terms & Conditions</span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* Direct Email Support & Privacy Tag */}
        <div className="rounded-2xl border border-slate-100 bg-slate-50 p-3.5 flex items-center justify-between text-[11px] text-slate-600">
          <div className="flex items-center gap-2">
            <Lock className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>Support: ahredoy420@gmail.com</span>
          </div>
          <span className="font-semibold text-emerald-700">100% Free</span>
        </div>
      </div>
    </div>
  );
};
