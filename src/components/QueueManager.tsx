import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  Trash2,
  RefreshCw,
  Archive,
  Eye,
  FileText,
  Image as ImageIcon,
  Music,
  Video,
  Database,
  Layers,
} from 'lucide-react';
import { ConversionTask, FileCategory } from '../types';
import { globalQueue } from '../services/conversionQueue';
import { SUPPORTED_FORMATS } from '../data/convertersRegistry';

interface QueueManagerProps {
  tasks: ConversionTask[];
  onPreviewTask: (task: ConversionTask) => void;
}

export const QueueManager: React.FC<QueueManagerProps> = ({ tasks, onPreviewTask }) => {
  const [isZipping, setIsZipping] = useState(false);
  const [zipProgress, setZipProgress] = useState(0);
  const [zipError, setZipError] = useState<string | null>(null);

  if (tasks.length === 0) {
    return null;
  }

  const completedTasks = tasks.filter((t) => t.status === 'completed');
  const processingTasks = tasks.filter((t) => t.status === 'processing');
  const queuedTasks = tasks.filter((t) => t.status === 'queued');
  const errorTasks = tasks.filter((t) => t.status === 'error');

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const handleDownloadSingle = (task: ConversionTask) => {
    if (!task.resultUrl) return;
    const baseName = task.originalName.substring(0, task.originalName.lastIndexOf('.')) || task.originalName;
    const downloadName = `${baseName}.${task.targetFormat}`;

    const link = document.createElement('a');
    link.href = task.resultUrl;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadAllZip = async () => {
    if (completedTasks.length === 0) return;
    setIsZipping(true);
    setZipProgress(10);
    setZipError(null);

    try {
      const zipBlob = await globalQueue.downloadAllAsZip((pct) => setZipProgress(pct));
      const zipUrl = URL.createObjectURL(zipBlob);

      const link = document.createElement('a');
      link.href = zipUrl;
      link.download = `ZeroCloudify_Batch_${Date.now()}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(zipUrl), 30000);

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#059669', '#0d9488', '#2563eb'],
      });
    } catch (err: any) {
      setZipError(err.message || 'Failed to create ZIP archive.');
    } finally {
      setIsZipping(false);
      setZipProgress(0);
    }
  };

  const getCategoryIcon = (category: FileCategory) => {
    switch (category) {
      case 'image':
        return <ImageIcon className="h-4 w-4 text-emerald-600" />;
      case 'audio':
        return <Music className="h-4 w-4 text-cyan-600" />;
      case 'video':
        return <Video className="h-4 w-4 text-purple-600" />;
      case 'document':
        return <FileText className="h-4 w-4 text-amber-600" />;
      case 'data':
        return <Database className="h-4 w-4 text-blue-600" />;
    }
  };

  return (
    <div id="queue-section" className="w-full max-w-4xl mx-auto rounded-3xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm space-y-3 sm:space-y-4">
      {/* Queue Header with Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3 sm:pb-4">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <span>Conversion Queue</span>
              <span className="rounded-full bg-emerald-100/70 px-2 py-0.5 text-xs text-emerald-800 font-mono font-bold">
                {completedTasks.length}/{tasks.length} Done
              </span>
            </h3>
            <p className="text-[11px] text-slate-500">
              In-browser parallel queue (3 threads active)
            </p>
          </div>
        </div>

        {/* Global Batch Controls */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {completedTasks.length > 0 && (
            <button
              onClick={handleDownloadAllZip}
              disabled={isZipping}
              className="flex-1 sm:flex-initial flex min-h-[42px] sm:min-h-[36px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 sm:px-4 py-2 text-xs font-bold text-white shadow-sm shadow-emerald-600/20 hover:bg-emerald-700 transition cursor-pointer disabled:opacity-50 active:scale-95"
            >
              <Archive className="h-4 w-4" />
              <span>
                {isZipping ? `Zipping (${zipProgress}%)...` : `Save All (${completedTasks.length}) as ZIP`}
              </span>
            </button>
          )}

          {completedTasks.length > 0 && (
            <button
              onClick={() => globalQueue.clearCompleted()}
              className="min-h-[42px] sm:min-h-[36px] rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition cursor-pointer active:scale-95"
            >
              Clear Done
            </button>
          )}

          <button
            onClick={() => globalQueue.clearAll()}
            className="flex min-h-[42px] min-w-[42px] sm:min-h-[36px] sm:min-w-[36px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-2 text-slate-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 transition cursor-pointer active:scale-95"
            title="Clear all queue items"
            aria-label="Clear all queue items"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Zip Error Notice */}
      {zipError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
            <span>{zipError}</span>
          </div>
          <button
            onClick={() => setZipError(null)}
            className="text-xs font-semibold text-red-700 hover:text-red-900 cursor-pointer underline shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Task List */}
      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-0.5">
        {tasks.map((task) => {
          return (
            <div
              key={task.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-3 sm:p-4 transition hover:border-slate-300"
            >
              {/* File Info */}
              <div className="flex items-start sm:items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 shadow-xs mt-0.5 sm:mt-0">
                  {getCategoryIcon(task.category)}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <p className="truncate text-xs sm:text-sm font-bold text-slate-900 max-w-[180px] sm:max-w-xs" title={task.originalName}>
                      {task.originalName}
                    </p>
                    <span className="rounded bg-slate-200/80 px-1.5 py-0.2 text-[9px] font-mono text-slate-700 uppercase font-black">
                      {task.originalExt} → {task.targetFormat}
                    </span>
                  </div>

                  {/* Progress bar and status string */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-slate-500">
                      <span className="truncate pr-2">{task.stageText}</span>
                      <span className="font-mono shrink-0">
                        {task.status === 'completed' && task.resultSize
                          ? `${formatBytes(task.originalSize)} → ${formatBytes(task.resultSize)}`
                          : formatBytes(task.originalSize)}
                      </span>
                    </div>

                    {/* Visual Progress Bar */}
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <div
                        className={`h-full transition-all duration-200 ${
                          task.status === 'completed'
                            ? 'bg-emerald-600'
                            : task.status === 'error'
                            ? 'bg-red-500'
                            : 'bg-teal-600'
                        }`}
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Status & Actions Bar */}
              <div className="flex items-center justify-between sm:justify-end gap-2 border-t border-slate-200/60 sm:border-0 pt-2 sm:pt-0">
                {/* Status Indicator */}
                <div>
                  {task.status === 'completed' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-bold text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="h-3 w-3" /> Done
                    </span>
                  )}
                  {task.status === 'processing' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] sm:text-xs font-bold text-teal-700 border border-teal-200 animate-pulse">
                      <RefreshCw className="h-3 w-3 animate-spin" /> {task.progress}%
                    </span>
                  )}
                  {task.status === 'queued' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] text-slate-600">
                      <Clock className="h-3 w-3" /> Queued
                    </span>
                  )}
                  {task.status === 'error' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 sm:px-2.5 py-0.5 sm:py-1 text-[11px] font-bold text-red-600 border border-red-200">
                      <AlertCircle className="h-3 w-3" /> Error
                    </span>
                  )}
                </div>

                {/* Tactile Touch Buttons */}
                <div className="flex items-center gap-1.5">
                  {task.status === 'completed' && (
                    <>
                      <button
                        onClick={() => onPreviewTask(task)}
                        className="flex min-h-[38px] min-w-[38px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition cursor-pointer shadow-xs active:scale-95"
                        title="Preview converted file"
                        aria-label="Preview converted file"
                      >
                        <Eye className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => handleDownloadSingle(task)}
                        className="flex min-h-[38px] sm:min-h-[34px] items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 sm:px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 transition cursor-pointer shadow-xs active:scale-95"
                        title="Download converted file"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Save</span>
                      </button>
                    </>
                  )}

                  {task.status === 'error' && (
                    <button
                      onClick={() => globalQueue.retryTask(task.id)}
                      className="flex min-h-[38px] sm:min-h-[34px] items-center justify-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer shadow-xs active:scale-95"
                    >
                      <RefreshCw className="h-3.5 w-3.5" /> Retry
                    </button>
                  )}

                  <button
                    onClick={() => globalQueue.removeTask(task.id)}
                    className="flex min-h-[38px] min-w-[38px] sm:min-h-[34px] sm:min-w-[34px] items-center justify-center rounded-xl text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition cursor-pointer active:scale-95"
                    title="Remove from queue"
                    aria-label="Remove task from queue"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
