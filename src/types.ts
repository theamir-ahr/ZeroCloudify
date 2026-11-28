/**
 * ZeroCloudify - Type Definitions
 * 100% Client-Side File Converter Platform
 */

export type FileCategory = 'image' | 'document' | 'audio' | 'video' | 'data';

export type TaskStatus = 'queued' | 'processing' | 'completed' | 'error' | 'cancelled';

export interface FormatMeta {
  ext: string;
  label: string;
  mime: string;
  category: FileCategory;
  description: string;
  lossless?: boolean;
  supportedTargets: string[];
}

export interface ConversionOptionSettings {
  // Image settings
  imageQuality: number; // 0.1 to 1.0
  imageScale: number; // 0.25, 0.5, 1.0, 2.0
  imageWidth?: number;
  imageHeight?: number;
  maintainAspectRatio: boolean;

  // Audio & Video settings
  audioBitrate: 128 | 192 | 256 | 320;
  audioSampleRate: 22050 | 44100 | 48000;
  extractAudioOnly: boolean;

  // Document settings
  serverlessFallback: boolean; // Optional serverless fallback for heavy Word/Excel
  pdfOrientation: 'portrait' | 'landscape';
  pdfPageSize: 'a4' | 'letter' | 'original';
}

export interface ConversionTask {
  id: string;
  file: File;
  originalName: string;
  originalSize: number;
  originalExt: string;
  targetFormat: string;
  category: FileCategory;
  status: TaskStatus;
  progress: number; // 0 to 100
  stageText: string;
  createdAt: number;
  startedAt?: number;
  completedAt?: number;
  resultBlob?: Blob;
  resultUrl?: string;
  resultSize?: number;
  error?: string;
  options: ConversionOptionSettings;
}

export interface ConversionPair {
  slug: string; // e.g., "png-to-webp"
  from: string;
  to: string;
  fromLabel: string;
  toLabel: string;
  category: FileCategory;
  title: string;
  metaDescription: string;
  heroHeadline: string;
  overview: string;
  benefits: string[];
  steps: { title: string; desc: string }[];
  comparison: {
    feature: string;
    fromVal: string;
    toVal: string;
  }[];
  faqs: {
    q: string;
    a: string;
  }[];
}

export interface QueueTelemetry {
  totalQueued: number;
  activeProcessing: number;
  completedCount: number;
  errorCount: number;
  totalOriginalBytes: number;
  totalConvertedBytes: number;
  bytesUploadedToServer: number; // Always 0
  workerThreads: number;
  approxMemoryMb: number;
}
