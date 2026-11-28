import React from 'react';
import { X, SlidersHorizontal, Image as ImageIcon, Music, FileText, Check } from 'lucide-react';
import { ConversionOptionSettings } from '../types';

interface ConversionSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  options: ConversionOptionSettings;
  onChangeOptions: (opts: Partial<ConversionOptionSettings>) => void;
}

export const ConversionSettingsModal: React.FC<ConversionSettingsModalProps> = ({
  isOpen,
  onClose,
  options,
  onChangeOptions,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl space-y-5 text-slate-800"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Engine & Output Settings</h3>
              <p className="text-xs text-slate-500">Fine-tune compression quality and conversion presets</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Settings Sections */}
        <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
          {/* Image Settings */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 uppercase tracking-wide">
              <ImageIcon className="h-4 w-4" />
              <span>Image Raster Settings</span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-700 font-medium">Compression Quality</span>
                <span className="font-mono text-emerald-700 font-bold">
                  {Math.round((options.imageQuality || 0.9) * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={Math.round((options.imageQuality || 0.9) * 100)}
                onChange={(e) => onChangeOptions({ imageQuality: Number(e.target.value) / 100 })}
                className="w-full accent-emerald-600 cursor-pointer"
              />
              <p className="text-[11px] text-slate-500">
                Recommended: 85-92% for optimal balance of tiny file size and crisp photographic sharpness.
              </p>
            </div>

            {/* Resolution Scaling */}
            <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
              <span className="text-xs text-slate-700 font-medium">Resolution Scale</span>
              <div className="grid grid-cols-4 gap-2">
                {[0.25, 0.5, 1.0, 2.0].map((scale) => (
                  <button
                    key={scale}
                    onClick={() => onChangeOptions({ imageScale: scale })}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition cursor-pointer ${
                      options.imageScale === scale
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {scale}x {scale === 1.0 && '(Original)'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Audio & Media Settings */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 uppercase tracking-wide">
              <Music className="h-4 w-4" />
              <span>Audio Synthesis & Bitrate</span>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs text-slate-700 font-medium">Output Bitrate</span>
              <div className="grid grid-cols-4 gap-2">
                {[128, 192, 256, 320].map((bitrate) => (
                  <button
                    key={bitrate}
                    onClick={() => onChangeOptions({ audioBitrate: bitrate as any })}
                    className={`rounded-lg py-1.5 text-xs font-semibold transition cursor-pointer ${
                      options.audioBitrate === bitrate
                        ? 'bg-teal-600 text-white shadow-xs'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {bitrate}k
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-slate-500">
                192k is ideal for podcasts and voice; 320k provides transparent CD/studio reproduction.
              </p>
            </div>
          </div>

          {/* Document Serverless Fallback Setting */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 uppercase tracking-wide">
              <FileText className="h-4 w-4" />
              <span>Document Engine Strategy</span>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={options.serverlessFallback}
                onChange={(e) => onChangeOptions({ serverlessFallback: e.target.checked })}
                className="mt-1 h-4 w-4 rounded border-slate-300 accent-emerald-600 cursor-pointer"
              />
              <div className="space-y-0.5">
                <span className="text-xs font-semibold text-slate-900">
                  Enable Serverless Fallback for Complex Layouts
                </span>
                <p className="text-[11px] text-slate-500">
                  By default, 100% of processing is performed on your device. Enable this only if you are converting heavily nested Word/Excel tables requiring serverless assistance.
                </p>
              </div>
            </label>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer shadow-xs active:scale-95"
          >
            <Check className="h-4 w-4" />
            <span>Apply Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};
