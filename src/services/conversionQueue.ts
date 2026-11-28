import JSZip from 'jszip';
import { ConversionTask, ConversionOptionSettings, FileCategory } from '../types';
import { convertImage } from './imageConverter';
import { convertDocument } from './documentConverter';
import { convertMedia } from './mediaConverter';
import { SUPPORTED_FORMATS } from '../data/convertersRegistry';

type QueueListener = (tasks: ConversionTask[]) => void;

export class ConversionQueueManager {
  private tasks: ConversionTask[] = [];
  private activeCount: number = 0;
  private readonly maxConcurrency: number = 3; // Enforce max 3 concurrent conversions to prevent OOM
  private listeners: Set<QueueListener> = new Set();
  private isProcessing: boolean = false;

  constructor() {
    // Check Web Worker availability
    if (typeof window !== 'undefined') {
      window.addEventListener('beforeunload', (e) => {
        if (this.activeCount > 0) {
          e.preventDefault();
          e.returnValue = 'Conversions are still running locally. Leaving now will cancel them.';
        }
      });
    }
  }

  public subscribe(listener: QueueListener): () => void {
    this.listeners.add(listener);
    listener([...this.tasks]);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const copy = [...this.tasks];
    this.listeners.forEach((listener) => listener(copy));
  }

  public getTasks(): ConversionTask[] {
    return [...this.tasks];
  }

  public getActiveCount(): number {
    return this.activeCount;
  }

  /**
   * Determine file category from extension
   */
  public detectCategory(ext: string): FileCategory {
    const meta = SUPPORTED_FORMATS[ext.toLowerCase()];
    if (meta) return meta.category;
    if (['jpg', 'jpeg', 'png', 'webp', 'gif', 'svg', 'bmp', 'ico', 'avif', 'heic'].includes(ext)) return 'image';
    if (['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a'].includes(ext)) return 'audio';
    if (['mp4', 'webm', 'mov', 'avi', 'mkv'].includes(ext)) return 'video';
    if (['pdf', 'docx', 'doc', 'txt', 'md', 'html'].includes(ext)) return 'document';
    if (['csv', 'json', 'yaml', 'xml'].includes(ext)) return 'data';
    return 'document';
  }

  /**
   * Enqueue files with default target format
   */
  public addFiles(
    files: File[],
    defaultTarget?: string,
    globalOptions?: Partial<ConversionOptionSettings>
  ): string[] {
    const newIds: string[] = [];

    for (const file of files) {
      const ext = file.name.split('.').pop()?.toLowerCase() || '';
      const category = this.detectCategory(ext);

      // Determine default target
      let target = defaultTarget;
      if (!target) {
        if (category === 'image') target = ext === 'png' ? 'webp' : 'png';
        else if (category === 'audio') target = ext === 'wav' ? 'mp3' : 'wav';
        else if (category === 'video') target = 'mp3';
        else if (category === 'document') target = ext === 'pdf' ? 'docx' : 'pdf';
        else if (category === 'data') target = ext === 'csv' ? 'json' : 'csv';
        else target = 'pdf';
      }

      const initialOptions: ConversionOptionSettings = {
        imageQuality: 0.9,
        imageScale: 1.0,
        maintainAspectRatio: true,
        audioBitrate: 192,
        audioSampleRate: 44100,
        extractAudioOnly: false,
        serverlessFallback: false,
        pdfOrientation: 'portrait',
        pdfPageSize: 'a4',
        ...globalOptions,
      };

      const task: ConversionTask = {
        id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        file,
        originalName: file.name,
        originalSize: file.size,
        originalExt: ext,
        targetFormat: target.toLowerCase(),
        category,
        status: 'queued',
        progress: 0,
        stageText: 'Queued in memory-safe worker queue',
        createdAt: Date.now(),
        options: initialOptions,
      };

      this.tasks.push(task);
      newIds.push(task.id);
    }

    this.notify();
    this.processNext();
    return newIds;
  }

  public updateTaskTarget(taskId: string, targetFormat: string) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (task && task.status === 'queued') {
      task.targetFormat = targetFormat.toLowerCase();
      this.notify();
    }
  }

  public updateTaskOptions(taskId: string, options: Partial<ConversionOptionSettings>) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (task) {
      task.options = { ...task.options, ...options };
      this.notify();
    }
  }

  public retryTask(taskId: string) {
    const task = this.tasks.find((t) => t.id === taskId);
    if (task && (task.status === 'error' || task.status === 'cancelled')) {
      task.status = 'queued';
      task.progress = 0;
      task.stageText = 'Re-queued for processing';
      task.error = undefined;
      this.notify();
      this.processNext();
    }
  }

  public removeTask(taskId: string) {
    const index = this.tasks.findIndex((t) => t.id === taskId);
    if (index !== -1) {
      const task = this.tasks[index];
      if (task.resultUrl) {
        URL.revokeObjectURL(task.resultUrl);
      }
      this.tasks.splice(index, 1);
      this.notify();
    }
  }

  public clearCompleted() {
    this.tasks = this.tasks.filter((t) => {
      if (t.status === 'completed') {
        if (t.resultUrl) URL.revokeObjectURL(t.resultUrl);
        return false;
      }
      return true;
    });
    this.notify();
  }

  public clearAll() {
    this.tasks.forEach((t) => {
      if (t.resultUrl) URL.revokeObjectURL(t.resultUrl);
    });
    this.tasks = [];
    this.notify();
  }

  /**
   * Core concurrency manager: dispatches up to maxConcurrency tasks
   */
  private async processNext() {
    if (this.activeCount >= this.maxConcurrency) {
      return;
    }

    const nextTask = this.tasks.find((t) => t.status === 'queued');
    if (!nextTask) {
      return;
    }

    this.activeCount++;
    nextTask.status = 'processing';
    nextTask.startedAt = Date.now();
    nextTask.progress = 5;
    nextTask.stageText = 'Allocating local worker thread...';
    this.notify();

    // Trigger next concurrent slot if available
    if (this.activeCount < this.maxConcurrency) {
      this.processNext();
    }

    try {
      await this.executeTaskConversion(nextTask);
    } catch (err: any) {
      console.error(`Task ${nextTask.id} conversion error:`, err);
      nextTask.status = 'error';
      nextTask.error = err?.message || 'Conversion failed. Please try a different target format or retry.';
      nextTask.stageText = 'Failed';
      nextTask.completedAt = Date.now();
    } finally {
      this.activeCount--;
      this.notify();
      // Continue draining queue
      this.processNext();
    }
  }

  /**
   * Executes conversion according to format category with progress reporting
   */
  private async executeTaskConversion(task: ConversionTask): Promise<void> {
    const onProgress = (percent: number, stage: string) => {
      task.progress = Math.min(100, Math.max(0, percent));
      task.stageText = stage;
      this.notify();
    };

    let resultBlob: Blob;

    if (task.category === 'image') {
      const res = await convertImage(task.file, task.targetFormat, task.options, onProgress);
      resultBlob = res.blob;
    } else if (task.category === 'audio' || task.category === 'video') {
      const res = await convertMedia(task.file, task.targetFormat, task.options, onProgress);
      resultBlob = res.blob;
    } else {
      // Document or Data
      const res = await convertDocument(task.file, task.targetFormat, task.options, onProgress);
      resultBlob = res.blob;
    }

    task.resultBlob = resultBlob;
    task.resultSize = resultBlob.size;
    task.resultUrl = URL.createObjectURL(resultBlob);
    task.status = 'completed';
    task.progress = 100;
    task.stageText = 'Finished 100% locally';
    task.completedAt = Date.now();
  }

  /**
   * Packages all completed conversions into a single ZIP file
   */
  public async downloadAllAsZip(onProgress?: (percent: number) => void): Promise<Blob> {
    const completedTasks = this.tasks.filter((t) => t.status === 'completed' && t.resultBlob);
    if (completedTasks.length === 0) {
      throw new Error('No completed conversions available to download.');
    }

    const zip = new JSZip();

    for (let i = 0; i < completedTasks.length; i++) {
      const task = completedTasks[i];
      const baseName = task.originalName.substring(0, task.originalName.lastIndexOf('.')) || task.originalName;
      const finalFileName = `${baseName}.${task.targetFormat}`;
      zip.file(finalFileName, task.resultBlob!);
      onProgress?.(Math.round(((i + 1) / completedTasks.length) * 50));
    }

    const zipBlob = await zip.generateAsync(
      { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } },
      (metadata) => {
        onProgress?.(50 + Math.round(metadata.percent / 2));
      }
    );

    return zipBlob;
  }
}

// Singleton instance for global queue access
export const globalQueue = new ConversionQueueManager();
