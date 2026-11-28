import React from 'react';
import { ShieldCheck, Cpu, WifiOff, Sparkles, Menu } from 'lucide-react';

interface NavbarProps {
  onOpenOfflineTest: () => void;
  onOpenAioDirectory: () => void;
  onResetToHome: () => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
  onOpenPrivacy: () => void;
  onOpenMobileMenu: () => void;
  activeCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenOfflineTest,
  onOpenAioDirectory,
  onResetToHome,
  onOpenAbout,
  onOpenContact,
  onOpenPrivacy,
  onOpenMobileMenu,
  activeCount,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white sm:bg-white/95 sm:backdrop-blur-md shadow-xs">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8 gap-2">
        {/* Brand Logo */}
        <button
          onClick={onResetToHome}
          className="group flex items-center gap-2 sm:gap-3 text-left transition hover:opacity-95 cursor-pointer min-w-0 shrink-0"
        >
          <div className="shrink-0 relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20 ring-1 ring-emerald-500/30">
            <ShieldCheck className="h-4.5 w-4.5 sm:h-6 sm:w-6 transition-transform group-hover:scale-110" />
            <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[9px] font-bold text-emerald-700 ring-1 ring-emerald-300">
              0
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="text-base sm:text-xl font-bold tracking-tight text-slate-900 truncate">
                Zero<span className="text-emerald-600">Cloudify</span>
              </span>
              <span className="hidden md:inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 ring-1 ring-emerald-200">
                100% Client-Side
              </span>
            </div>
            <p className="text-[10px] sm:text-[11px] text-slate-500 truncate leading-tight">
              <span className="sm:hidden">100% Local • 0B Uploaded</span>
              <span className="hidden sm:inline">Unlimited • No Signups • 0B Uploaded</span>
            </p>
          </div>
        </button>

        {/* Central Navigation Links (Desktop / Tablet) */}
        <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-600">
          <button
            onClick={onResetToHome}
            className="hover:text-emerald-700 transition cursor-pointer"
          >
            Converter
          </button>
          <button
            onClick={onOpenAbout}
            className="hover:text-emerald-700 transition cursor-pointer"
          >
            About
          </button>
          <button
            onClick={onOpenContact}
            className="hover:text-emerald-700 transition cursor-pointer"
          >
            Contact
          </button>
          <button
            onClick={onOpenPrivacy}
            className="hover:text-emerald-700 transition cursor-pointer"
          >
            Privacy
          </button>
        </nav>

        {/* Desktop Action Buttons & Mobile Menu Trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <div className="hidden xl:flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700">
            <Cpu className="h-3 w-3 text-teal-600" />
            <span>Workers: 3</span>
            {activeCount > 0 && (
              <span className="rounded-full bg-teal-100 px-1 py-0.2 text-[9px] font-bold text-teal-800">
                {activeCount}
              </span>
            )}
          </div>

          <button
            onClick={onOpenOfflineTest}
            className="flex min-h-[34px] sm:min-h-[34px] items-center gap-1 sm:gap-1.5 rounded-lg border border-slate-200 bg-white px-2 sm:px-2.5 py-1 text-xs font-medium text-slate-700 shadow-xs transition hover:border-emerald-300 hover:bg-slate-50 hover:text-slate-900 cursor-pointer active:scale-95 shrink-0"
            title="Verify that ZeroCloudify converts files completely offline without internet connection"
          >
            <WifiOff className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span className="text-[11px] sm:text-xs">Offline</span>
          </button>

          <button
            onClick={onOpenAioDirectory}
            className="hidden sm:flex min-h-[34px] items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 shadow-xs transition hover:bg-emerald-100 cursor-pointer active:scale-95 shrink-0"
            title="View AI Engine Optimization (AIO) & Semantic Schema Directory"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
            <span>AIO Schema</span>
          </button>

          {/* Mobile Drawer Trigger (Tactile Hamburger Menu) */}
          <button
            onClick={onOpenMobileMenu}
            className="lg:hidden flex min-h-[34px] min-w-[34px] items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 active:scale-95 transition cursor-pointer"
            aria-label="Open mobile menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
