import React, { useState, useRef } from 'react';
import {
  UploadCloud,
  FileCheck,
  ShieldCheck,
  ArrowRight,
  ArrowLeftRight,
  Sparkles,
  Settings,
  Layers,
  Zap,
  FolderOpen,
} from 'lucide-react';
import { SUPPORTED_FORMATS } from '../data/convertersRegistry';
import { FileCategory } from '../types';

interface DropZoneProps {
  onFilesDropped: (files: File[]) => void;
  selectedFrom: string;
  selectedTo: string;
  onFromChange: (from: string) => void;
  onToChange: (to: string) => void;
  onOpenSettings: () => void;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onFilesDropped,
  selectedFrom,
  selectedTo,
  onFromChange,
  onToChange,
  onOpenSettings,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fromMeta = SUPPORTED_FORMATS[selectedFrom] || SUPPORTED_FORMATS['png'];
  const targetOptions = fromMeta?.supportedTargets || ['webp', 'jpg', 'pdf'];

  // Quick popular formats for 1-tap mobile selection
  const quickTargets = ['webp', 'png', 'jpg', 'pdf', 'mp3', 'docx'];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const filesArray = Array.from(e.dataTransfer.files);
      onFilesDropped(filesArray);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const filesArray = Array.from(e.target.files);
      onFilesDropped(filesArray);
      e.target.value = ''; // Reset input to allow re-uploading same file
    }
  };

  const handleSwapFormats = () => {
    // If reverse conversion is supported or exists in registry
    const targetMeta = SUPPORTED_FORMATS[selectedTo];
    if (targetMeta) {
      const newTo = targetMeta.supportedTargets.includes(selectedFrom)
        ? selectedFrom
        : targetMeta.supportedTargets[0] || 'pdf';
      onFromChange(selectedTo);
      onToChange(newTo);
    } else {
      // Direct swap
      const temp = selectedFrom;
      onFromChange(selectedTo);
      onToChange(temp);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-3 sm:space-y-4">
      {/* Target Format Quick Selectors Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-3 sm:p-3.5 shadow-xs space-y-2.5 sm:space-y-0">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-3">
          {/* Format Selectors Lockup */}
          <div className="flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
            <span className="hidden sm:inline text-xs font-bold text-slate-500 uppercase tracking-wider shrink-0">
              Convert:
            </span>

            {/* Source Selector */}
            <div className="relative flex-1 sm:flex-initial min-w-0">
              <label htmlFor="source-format-select" className="sr-only">
                Source Format
              </label>
              <select
                id="source-format-select"
                value={selectedFrom}
                onChange={(e) => onFromChange(e.target.value)}
                className="w-full sm:w-auto appearance-none rounded-xl border border-slate-200 bg-slate-50 px-3 sm:px-3 py-2 sm:py-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-extrabold text-slate-900 uppercase focus:border-emerald-500 focus:bg-white focus:outline-none cursor-pointer transition pr-7 text-center sm:text-left"
              >
                {Object.keys(SUPPORTED_FORMATS).map((ext) => (
                  <option key={ext} value={ext}>
                    {SUPPORTED_FORMATS[ext].label} (.{ext})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 text-[10px]">
                ▼
              </div>
            </div>

            {/* Interactive Swap Button */}
            <button
              onClick={handleSwapFormats}
              title="Swap From and To formats"
              className="flex h-11 w-11 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-100/80 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-700 active:scale-90 transition cursor-pointer text-slate-600"
              aria-label="Swap formats"
            >
              <ArrowLeftRight className="h-4 w-4" />
            </button>

            {/* Target Selector */}
            <div className="relative flex-1 sm:flex-initial min-w-0">
              <label htmlFor="target-format-select" className="sr-only">
                Target Format
              </label>
              <select
                id="target-format-select"
                value={selectedTo}
                onChange={(e) => onToChange(e.target.value)}
                className="w-full sm:w-auto appearance-none rounded-xl border border-emerald-300 bg-emerald-50 px-3 sm:px-3 py-2 sm:py-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-black text-emerald-800 uppercase focus:border-emerald-500 focus:bg-white focus:outline-none cursor-pointer transition pr-7 text-center sm:text-left"
              >
                {targetOptions.map((ext) => (
                  <option key={ext} value={ext}>
                    {SUPPORTED_FORMATS[ext]?.label || ext.toUpperCase()} (.{ext})
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-emerald-600 text-[10px]">
                ▼
              </div>
            </div>
          </div>

          {/* Engine Settings button */}
          <div className="flex items-center justify-between sm:justify-end gap-2 pt-1 sm:pt-0 border-t border-slate-100 sm:border-0">
            <span className="sm:hidden text-[11px] text-slate-500 font-medium">Advanced options:</span>
            <button
              onClick={onOpenSettings}
              className="flex min-h-[38px] sm:min-h-[36px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition cursor-pointer active:scale-98"
            >
              <Settings className="h-3.5 w-3.5 text-slate-500" />
              <span>Engine Settings</span>
            </button>
          </div>
        </div>

        {/* Quick Targets Pill Strip for 1-Tap Mobile Switching */}
        <div className="flex items-center gap-1.5 pt-2 border-t border-slate-100 overflow-x-auto pb-0.5 scrollbar-none text-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            Quick:
          </span>
          {targetOptions.slice(0, 6).map((fmt) => {
            const isActive = selectedTo.toLowerCase() === fmt.toLowerCase();
            return (
              <button
                key={fmt}
                onClick={() => onToChange(fmt)}
                className={`min-h-[30px] rounded-lg px-2.5 py-1 text-xs font-bold uppercase transition cursor-pointer shrink-0 active:scale-95 ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {fmt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Drag-and-Drop Area / Mobile Tap Hub */}
      <div
        role="button"
        tabIndex={0}
        aria-label="Drop files here or click to browse from device"
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        className={`relative group flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-5 sm:p-12 text-center transition-all cursor-pointer select-none active:scale-[0.99] ${
          isDragOver
            ? 'border-emerald-500 bg-emerald-50/70 scale-[1.008]'
            : 'border-slate-300 bg-white hover:border-emerald-400 hover:bg-slate-50/60 shadow-xs'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={handleFileInputChange}
          className="hidden"
        />

        {/* Upload Icon */}
        <div className="relative mb-3 sm:mb-4 flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 shadow-xs transition-transform group-hover:scale-105">
          <UploadCloud className="h-7 w-7 sm:h-10 sm:w-10" />
        </div>

        <h3 className="text-base sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          <span className="sm:hidden">Tap to convert files to </span>
          <span className="hidden sm:inline">Drop your files here to convert to </span>
          <span className="text-emerald-700 uppercase underline decoration-emerald-300 decoration-2 underline-offset-4">
            {selectedTo}
          </span>
        </h3>

        <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-600 max-w-md leading-normal">
          <span className="sm:hidden">Select documents, photos, audio, or video directly from your phone.</span>
          <span className="hidden sm:inline">Supports single files or massive batches. All processing is 100% client-side with zero size limits.</span>
        </p>

        {/* Tactile Primary Button */}
        <div className="mt-4 sm:mt-5 w-full sm:w-auto flex justify-center">
          <span className="w-full sm:w-auto min-h-[46px] sm:min-h-[42px] flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-600/20 group-hover:bg-emerald-700 transition active:scale-95">
            <FolderOpen className="h-4 w-4" />
            <span>Choose Files from Device</span>
          </span>
        </div>

        {/* Feature Badges */}
        <div className="mt-4 sm:mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" /> 100% Local (0B Uploaded)
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1 font-medium">
            <Zap className="h-3.5 w-3.5 text-teal-600" /> Multi-Thread Workers
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:flex items-center gap-1 font-medium">
            <Layers className="h-3.5 w-3.5 text-blue-600" /> Unlimited Batch Queue
          </span>
        </div>
      </div>
    </div>
  );
};
