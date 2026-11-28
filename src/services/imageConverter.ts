import { ConversionOptionSettings } from '../types';
import { PDFDocument } from 'pdf-lib';

export interface ImageConversionResult {
  blob: Blob;
  size: number;
}

/**
 * Loads an image file into an HTMLImageElement safely
 */
export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to decode image file. Format may be corrupt or unsupported by your browser.'));
    };
    img.src = url;
  });
}

/**
 * Converts any browser-supported image format to target format (png, jpg, webp, bmp, ico, pdf)
 */
export async function convertImage(
  file: File,
  targetFormat: string,
  options: ConversionOptionSettings,
  onProgress?: (percent: number, stage: string) => void
): Promise<ImageConversionResult> {
  onProgress?.(15, 'Decoding image raster...');

  // Special target: PDF Document
  if (targetFormat.toLowerCase() === 'pdf') {
    onProgress?.(40, 'Constructing vector PDF document...');
    const pdfDoc = await PDFDocument.create();
    const arrayBuffer = await file.arrayBuffer();

    let embeddedImage;
    if (file.type === 'image/jpeg' || file.name.endsWith('.jpg') || file.name.endsWith('.jpeg')) {
      embeddedImage = await pdfDoc.embedJpg(arrayBuffer);
    } else {
      // For PNG, WebP, SVG etc., rasterize to PNG first to guarantee embedding
      onProgress?.(55, 'Normalizing graphic for PDF container...');
      const img = await loadImageFromFile(file);
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 800;
      canvas.height = img.naturalHeight || 600;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      const pngBlob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), 'image/png'));
      const pngBuffer = await pngBlob.arrayBuffer();
      embeddedImage = await pdfDoc.embedPng(pngBuffer);
    }

    const { width, height } = embeddedImage.scale(1.0);
    const page = pdfDoc.addPage([width, height]);
    page.drawImage(embeddedImage, {
      x: 0,
      y: 0,
      width,
      height,
    });

    onProgress?.(85, 'Packaging PDF bytes...');
    const pdfBytes = await pdfDoc.save();
    const resultBlob = new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
    onProgress?.(100, 'Conversion complete');
    return { blob: resultBlob, size: resultBlob.size };
  }

  // Special target: SVG Vector Container
  if (targetFormat.toLowerCase() === 'svg') {
    onProgress?.(45, 'Synthesizing SVG vector document...');
    const img = await loadImageFromFile(file);
    const originalWidth = img.naturalWidth || 800;
    const originalHeight = img.naturalHeight || 600;
    const targetWidth = Math.round(originalWidth * (options.imageScale || 1.0));
    const targetHeight = Math.round(originalHeight * (options.imageScale || 1.0));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const dataUrl = canvas.toDataURL('image/png');

    const safeTitle = file.name
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const svgString = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${targetWidth}" height="${targetHeight}" viewBox="0 0 ${targetWidth} ${targetHeight}">
  <title>${safeTitle}</title>
  <image width="${targetWidth}" height="${targetHeight}" xlink:href="${dataUrl}"/>
</svg>`;

    const resultBlob = new Blob([svgString], { type: 'image/svg+xml' });
    onProgress?.(100, 'SVG vector packaging complete');
    return { blob: resultBlob, size: resultBlob.size };
  }

  // Standard image to image conversion via Canvas
  const img = await loadImageFromFile(file);
  onProgress?.(45, 'Processing canvas pixels...');

  const originalWidth = img.naturalWidth || 800;
  const originalHeight = img.naturalHeight || 600;

  // Calculate target dimensions
  let targetWidth = options.imageWidth || Math.round(originalWidth * options.imageScale);
  let targetHeight = options.imageHeight || Math.round(originalHeight * options.imageScale);

  if (options.maintainAspectRatio && options.imageWidth && !options.imageHeight) {
    targetHeight = Math.round((originalHeight / originalWidth) * targetWidth);
  } else if (options.maintainAspectRatio && options.imageHeight && !options.imageWidth) {
    targetWidth = Math.round((originalWidth / originalHeight) * targetHeight);
  }

  // Ensure positive dimensions
  targetWidth = Math.max(1, targetWidth);
  targetHeight = Math.max(1, targetHeight);

  // If ICO format, constrain to standard icon dimensions (e.g. 64x64 or 32x32)
  if (targetFormat === 'ico') {
    targetWidth = Math.min(64, targetWidth);
    targetHeight = Math.min(64, targetHeight);
  }

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Could not create Canvas 2D Rendering Context');
  }

  // Enable high-quality image smoothing
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Fill white background for formats that do not support transparency (like JPG / BMP)
  if (targetFormat === 'jpg' || targetFormat === 'jpeg' || targetFormat === 'bmp') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetWidth, targetHeight);
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  onProgress?.(75, `Encoding ${targetFormat.toUpperCase()} stream...`);

  let mimeType = 'image/png';
  let quality = options.imageQuality || 0.92;

  switch (targetFormat.toLowerCase()) {
    case 'jpg':
    case 'jpeg':
      mimeType = 'image/jpeg';
      break;
    case 'webp':
      mimeType = 'image/webp';
      break;
    case 'avif':
      // Check if browser canvas supports image/avif export, fallback to webp/png if not yet implemented
      mimeType = 'image/avif';
      break;
    case 'bmp':
      mimeType = 'image/bmp';
      break;
    case 'ico':
      mimeType = 'image/x-icon';
      break;
    case 'png':
    default:
      mimeType = 'image/png';
      break;
  }

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => {
        if (b) {
          resolve(b);
        } else {
          // If browser canvas doesn't support specific mime (like raw .ico / .avif on older engines), fallback to image/png
          canvas.toBlob((fallbackBlob) => {
            if (fallbackBlob) resolve(fallbackBlob);
            else reject(new Error('Canvas raster export failed.'));
          }, 'image/png');
        }
      },
      mimeType,
      quality
    );
  });

  onProgress?.(100, 'Finished image conversion');
  return { blob, size: blob.size };
}
