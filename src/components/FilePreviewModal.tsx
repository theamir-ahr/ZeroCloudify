import React, { useState, useEffect } from 'react';
import { X, Download, Copy, Check, Eye, Music, FileText, Image as ImageIcon } from 'lucide-react';
import { ConversionTask } from '../types';

interface FilePreviewModalProps {
  task: ConversionTask | null;
  onClose: () => void;
}

export const FilePreviewModal: React.FC<FilePreviewModalProps> = ({ task, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [textContent, setTextContent] = useState<string>('');

  useEffect(() => {
    if (!task || !task.resultBlob) {
      setTextContent('');
      return;
    }

    // If text or json or csv or md or html or docx, load snippet
    if (['txt', 'json', 'csv', 'md', 'html', 'yaml', 'xml'].includes(task.targetFormat)) {
      task.resultBlob.text().then((t) => setTextContent(t)).catch(() => setTextContent(''));
    }
  }, [task]);

  if (!task || !task.resultBlob) return null;

  const baseName = task.originalName.substring(0, task.originalName.lastIndexOf('.')) || task.originalName;
  const downloadName = `${baseName}.${task.targetFormat}`;

  const handleCopy = () => {
    if (!textContent) return;
    navigator.clipboard.writeText(textContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!task.resultUrl) return;
    const link = document.createElement('a');
    link.href = task.resultUrl;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isImage = ['png', 'jpg', 'jpeg', 'webp', 'avif', 'svg', 'bmp', 'ico'].includes(task.targetFormat);
  const isAudio = ['mp3', 'wav', 'ogg', 'aac', 'flac'].includes(task.targetFormat);
  const isVideo = ['mp4', 'webm'].includes(task.targetFormat);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl space-y-4 text-slate-800"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
              <Eye className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-slate-900 truncate max-w-[130px] sm:max-w-sm">{downloadName}</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 truncate">Converted 100% locally in browser memory</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-shrink-0">
            <button
              onClick={handleDownload}
              className="flex min-h-[38px] items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer shadow-xs active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              onClick={onClose}
              className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition cursor-pointer active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content Viewer */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 max-h-[60vh] overflow-auto flex items-center justify-center min-h-[220px]">
          {isImage && (
            <img
              src={task.resultUrl}
              alt="Converted Output Preview"
              className="max-h-[50vh] max-w-full rounded-lg object-contain shadow-sm border border-slate-200 bg-white"
            />
          )}

          {isAudio && (
            <div className="w-full max-w-md py-6 space-y-4 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 border border-teal-200">
                <Music className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">{downloadName}</p>
                <p className="text-xs text-slate-500">Pristine 16-bit PCM Audio Stream</p>
              </div>
              <audio controls src={task.resultUrl} className="w-full mt-2" />
            </div>
          )}

          {isVideo && (
            <video
              controls
              src={task.resultUrl}
              className="max-h-[50vh] max-w-full rounded-lg border border-slate-200"
            />
          )}

          {!isImage && !isAudio && !isVideo && (
            <div className="w-full space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono font-semibold">
                  {task.targetFormat.toUpperCase()} Document Data
                </span>
                {textContent && (
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 text-xs text-emerald-700 hover:text-emerald-800 font-semibold transition cursor-pointer"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Text'}</span>
                  </button>
                )}
              </div>
              <pre className="p-3 bg-white rounded-xl text-xs font-mono text-slate-800 overflow-x-auto whitespace-pre-wrap max-h-[40vh] border border-slate-200 shadow-xs">
                {textContent || '[Binary Document Generated • Ready to Download]'}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
