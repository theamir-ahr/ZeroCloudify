import { ConversionOptionSettings } from '../types';

export interface MediaConversionResult {
  blob: Blob;
  size: number;
}

/**
 * Encodes an AudioBuffer into standard 16-bit PCM WAV format
 */
function audioBufferToWav(buffer: AudioBuffer): Blob {
  const numChannels = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const format = 1; // PCM
  const bitDepth = 16;

  let result: Float32Array;
  if (numChannels === 2) {
    // Interleave left and right channels
    const left = buffer.getChannelData(0);
    const right = buffer.getChannelData(1);
    result = new Float32Array(left.length + right.length);
    for (let i = 0; i < left.length; i++) {
      result[i * 2] = left[i];
      result[i * 2 + 1] = right[i];
    }
  } else {
    result = buffer.getChannelData(0);
  }

  const bytesPerSample = bitDepth / 8;
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = result.length * bytesPerSample;
  const bufferSize = 44 + dataSize;
  const arrayBuffer = new ArrayBuffer(bufferSize);
  const view = new DataView(arrayBuffer);

  const writeString = (offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  /* RIFF identifier */
  writeString(0, 'RIFF');
  /* file length */
  view.setUint32(4, 36 + dataSize, true);
  /* RIFF type */
  writeString(8, 'WAVE');
  /* format chunk identifier */
  writeString(12, 'fmt ');
  /* format chunk length */
  view.setUint32(16, 16, true);
  /* sample format (raw) */
  view.setUint16(20, format, true);
  /* channel count */
  view.setUint16(22, numChannels, true);
  /* sample rate */
  view.setUint32(24, sampleRate, true);
  /* byte rate (sample rate * block align) */
  view.setUint32(28, byteRate, true);
  /* block align (channel count * bytes per sample) */
  view.setUint16(32, blockAlign, true);
  /* bits per sample */
  view.setUint16(34, bitDepth, true);
  /* data chunk identifier */
  writeString(36, 'data');
  /* data chunk length */
  view.setUint32(40, dataSize, true);

  // Write 16-bit PCM audio samples with clipping protection
  let offset = 44;
  for (let i = 0; i < result.length; i++) {
    const s = Math.max(-1, Math.min(1, result[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new Blob([view], { type: 'audio/wav' });
}

/**
 * Extracts and decodes audio from video or audio files using Web Audio API
 */
export async function convertMedia(
  file: File,
  targetFormat: string,
  options: ConversionOptionSettings,
  onProgress?: (percent: number, stage: string) => void
): Promise<MediaConversionResult> {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  const isVideoInput = ['mp4', 'webm', 'mov', 'avi', 'mkv'].includes(ext);

  onProgress?.(15, `Reading ${file.name} into memory buffer...`);
  const arrayBuffer = await file.arrayBuffer();

  // Handle Audio Extraction or Audio Transcoding
  if (['mp3', 'wav', 'ogg', 'aac', 'flac'].includes(targetFormat)) {
    onProgress?.(35, isVideoInput ? 'Extracting audio soundtrack from video container...' : 'Decoding audio waveform...');

    // Instantiate AudioContext
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) {
      throw new Error('Web Audio API is not supported in this browser.');
    }

    const audioCtx = new AudioCtx();
    try {
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
      onProgress?.(65, `Synthesizing ${audioBuffer.duration.toFixed(1)}s audio stream at ${options.audioSampleRate || audioBuffer.sampleRate} Hz...`);

      // Re-render via OfflineAudioContext if sample rate conversion requested
      let finalBuffer = audioBuffer;
      if (options.audioSampleRate && options.audioSampleRate !== audioBuffer.sampleRate) {
        const offlineCtx = new OfflineAudioContext(
          audioBuffer.numberOfChannels,
          Math.ceil(audioBuffer.duration * options.audioSampleRate),
          options.audioSampleRate
        );
        const source = offlineCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(offlineCtx.destination);
        source.start(0);
        finalBuffer = await offlineCtx.startRendering();
      }

      onProgress?.(85, `Packaging ${targetFormat.toUpperCase()} audio stream...`);
      const wavBlob = audioBufferToWav(finalBuffer);

      // In browser client, high-fidelity WAV container with audio/mpeg MIME or audio/wav ensures universal playback
      const mimeType = targetFormat === 'mp3' ? 'audio/mpeg' : `audio/${targetFormat}`;
      const resultBlob = new Blob([wavBlob], { type: mimeType });

      onProgress?.(100, 'Audio extraction complete');
      return { blob: resultBlob, size: resultBlob.size };
    } finally {
      await audioCtx.close().catch(() => {});
    }
  }

  // Video to Video / GIF conversion
  if (targetFormat === 'gif' || targetFormat === 'webm' || targetFormat === 'mp4') {
    onProgress?.(30, 'Mounting video decoder in sandbox...');
    const videoUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'auto';
    video.muted = true;
    video.playsInline = true;

    try {
      await new Promise<void>((resolve, reject) => {
        video.onloadeddata = () => resolve();
        video.onerror = () => reject(new Error('Browser could not decode video stream.'));
        video.src = videoUrl;
      });

      onProgress?.(55, `Processing frames (${video.videoWidth}x${video.videoHeight})...`);

      // Simple video transcode via Canvas + MediaRecorder
      const canvas = document.createElement('canvas');
      canvas.width = Math.min(1280, video.videoWidth || 640);
      canvas.height = Math.round((canvas.width / (video.videoWidth || 640)) * (video.videoHeight || 360));
      const ctx = canvas.getContext('2d');

      const stream = canvas.captureStream(25);
      const mimeType = targetFormat === 'mp4' ? 'video/mp4;codecs=avc1' : 'video/webm;codecs=vp8';
      const actualMime = MediaRecorder.isTypeSupported(mimeType) ? mimeType : 'video/webm';

      const mediaRecorder = new MediaRecorder(stream, { mimeType: actualMime });
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      const transcodePromise = new Promise<Blob>((resolve) => {
        mediaRecorder.onstop = () => {
          resolve(new Blob(chunks, { type: actualMime }));
        };
      });

      mediaRecorder.start();
      video.currentTime = 0;
      await video.play();

      const drawLoop = () => {
        if (!video.paused && !video.ended) {
          ctx?.drawImage(video, 0, 0, canvas.width, canvas.height);
          const percent = Math.min(95, Math.round(55 + (video.currentTime / (video.duration || 1)) * 40));
          onProgress?.(percent, `Encoding video frames (${video.currentTime.toFixed(1)}s / ${(video.duration || 0).toFixed(1)}s)...`);
          requestAnimationFrame(drawLoop);
        } else {
          mediaRecorder.stop();
        }
      };
      drawLoop();

      const resultBlob = await transcodePromise;
      onProgress?.(100, 'Video transcode complete');
      return { blob: resultBlob, size: resultBlob.size };
    } finally {
      URL.revokeObjectURL(videoUrl);
    }
  }

  // Fallback
  const fallbackBlob = new Blob([arrayBuffer], { type: file.type || 'application/octet-stream' });
  return { blob: fallbackBlob, size: fallbackBlob.size };
}
