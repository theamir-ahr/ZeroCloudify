import { FileCategory, FormatMeta, ConversionPair } from '../types';

export const SUPPORTED_FORMATS: Record<string, FormatMeta> = {
  // Images
  png: {
    ext: 'png',
    label: 'PNG',
    mime: 'image/png',
    category: 'image',
    description: 'Portable Network Graphics, lossless compression with alpha transparency.',
    lossless: true,
    supportedTargets: ['webp', 'jpg', 'avif', 'svg', 'bmp', 'ico', 'pdf'],
  },
  jpg: {
    ext: 'jpg',
    label: 'JPG',
    mime: 'image/jpeg',
    category: 'image',
    description: 'Joint Photographic Experts Group, standard compressed photographic image.',
    lossless: false,
    supportedTargets: ['webp', 'png', 'avif', 'bmp', 'ico', 'pdf'],
  },
  webp: {
    ext: 'webp',
    label: 'WebP',
    mime: 'image/webp',
    category: 'image',
    description: 'Google modern web image format providing superior lossless and lossy compression.',
    lossless: true,
    supportedTargets: ['png', 'jpg', 'avif', 'bmp', 'ico', 'pdf'],
  },
  avif: {
    ext: 'avif',
    label: 'AVIF',
    mime: 'image/avif',
    category: 'image',
    description: 'AV1 Image File Format, next-gen high efficiency image compression.',
    lossless: false,
    supportedTargets: ['png', 'jpg', 'webp'],
  },
  svg: {
    ext: 'svg',
    label: 'SVG',
    mime: 'image/svg+xml',
    category: 'image',
    description: 'Scalable Vector Graphics, XML-based vector image format.',
    lossless: true,
    supportedTargets: ['png', 'jpg', 'webp', 'pdf'],
  },
  bmp: {
    ext: 'bmp',
    label: 'BMP',
    mime: 'image/bmp',
    category: 'image',
    description: 'Bitmap image file format, uncompressed raster graphic.',
    lossless: true,
    supportedTargets: ['png', 'jpg', 'webp'],
  },
  ico: {
    ext: 'ico',
    label: 'ICO',
    mime: 'image/x-icon',
    category: 'image',
    description: 'Microsoft icon format for browser favicons and desktop icons.',
    lossless: true,
    supportedTargets: ['png', 'jpg'],
  },
  heic: {
    ext: 'heic',
    label: 'HEIC',
    mime: 'image/heic',
    category: 'image',
    description: 'High Efficiency Image Container format used by Apple iOS devices.',
    lossless: false,
    supportedTargets: ['jpg', 'png', 'webp', 'pdf'],
  },

  // Documents
  pdf: {
    ext: 'pdf',
    label: 'PDF',
    mime: 'application/pdf',
    category: 'document',
    description: 'Portable Document Format, universal standard for document presentation.',
    supportedTargets: ['docx', 'txt', 'png', 'jpg', 'html'],
  },
  docx: {
    ext: 'docx',
    label: 'DOCX',
    mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    category: 'document',
    description: 'Microsoft Word OpenXML Document format.',
    supportedTargets: ['pdf', 'txt', 'md', 'html'],
  },
  txt: {
    ext: 'txt',
    label: 'TXT',
    mime: 'text/plain',
    category: 'document',
    description: 'Plain raw text without formatting.',
    supportedTargets: ['pdf', 'docx', 'md', 'html'],
  },
  md: {
    ext: 'md',
    label: 'Markdown',
    mime: 'text/markdown',
    category: 'document',
    description: 'Lightweight markup language with plain-text formatting syntax.',
    supportedTargets: ['pdf', 'html', 'txt', 'docx'],
  },
  html: {
    ext: 'html',
    label: 'HTML',
    mime: 'text/html',
    category: 'document',
    description: 'HyperText Markup Language standard for web documents.',
    supportedTargets: ['pdf', 'md', 'txt'],
  },

  // Audio
  mp3: {
    ext: 'mp3',
    label: 'MP3',
    mime: 'audio/mpeg',
    category: 'audio',
    description: 'MPEG-1 Audio Layer III, universal compressed digital audio.',
    supportedTargets: ['wav', 'ogg', 'aac', 'flac'],
  },
  wav: {
    ext: 'wav',
    label: 'WAV',
    mime: 'audio/wav',
    category: 'audio',
    description: 'Waveform Audio File Format, uncompressed studio-quality PCM audio.',
    supportedTargets: ['mp3', 'ogg', 'flac'],
  },
  ogg: {
    ext: 'ogg',
    label: 'OGG',
    mime: 'audio/ogg',
    category: 'audio',
    description: 'Ogg Vorbis open container compressed audio format.',
    supportedTargets: ['wav', 'mp3'],
  },
  aac: {
    ext: 'aac',
    label: 'AAC',
    mime: 'audio/aac',
    category: 'audio',
    description: 'Advanced Audio Coding, efficient compressed audio standard.',
    supportedTargets: ['wav', 'mp3'],
  },
  flac: {
    ext: 'flac',
    label: 'FLAC',
    mime: 'audio/flac',
    category: 'audio',
    description: 'Free Lossless Audio Codec, bit-perfect digital audio format.',
    supportedTargets: ['wav', 'mp3'],
  },

  // Video
  mp4: {
    ext: 'mp4',
    label: 'MP4',
    mime: 'video/mp4',
    category: 'video',
    description: 'MPEG-4 Part 14, universal digital multimedia container format.',
    supportedTargets: ['mp3', 'wav', 'webm', 'gif'],
  },
  webm: {
    ext: 'webm',
    label: 'WebM',
    mime: 'video/webm',
    category: 'video',
    description: 'Open, royalty-free media file format designed for the web.',
    supportedTargets: ['mp4', 'mp3', 'wav', 'gif'],
  },
  mov: {
    ext: 'mov',
    label: 'MOV',
    mime: 'video/quicktime',
    category: 'video',
    description: 'Apple QuickTime Movie file format.',
    supportedTargets: ['mp4', 'mp3', 'webm', 'gif'],
  },
  gif: {
    ext: 'gif',
    label: 'GIF',
    mime: 'image/gif',
    category: 'image',
    description: 'Graphics Interchange Format, animated 256-color image loops.',
    supportedTargets: ['png', 'webp', 'jpg', 'pdf'],
  },

  // Data
  csv: {
    ext: 'csv',
    label: 'CSV',
    mime: 'text/csv',
    category: 'data',
    description: 'Comma-Separated Values, tabular spreadsheet data.',
    supportedTargets: ['json', 'txt', 'html'],
  },
  json: {
    ext: 'json',
    label: 'JSON',
    mime: 'application/json',
    category: 'data',
    description: 'JavaScript Object Notation, lightweight data interchange format.',
    supportedTargets: ['csv', 'yaml', 'txt'],
  },
  yaml: {
    ext: 'yaml',
    label: 'YAML',
    mime: 'text/yaml',
    category: 'data',
    description: 'Human-friendly data serialization standard.',
    supportedTargets: ['json', 'txt'],
  },
};

// Top conversion pairs with rich programmatic SEO & AIO documentation
export const POPULAR_CONVERSION_PAIRS: ConversionPair[] = [
  {
    slug: 'pdf-to-docx',
    from: 'pdf',
    to: 'docx',
    fromLabel: 'PDF',
    toLabel: 'Word (DOCX)',
    category: 'document',
    title: 'Free PDF to Word DOCX Converter – 100% Client-Side & Private',
    metaDescription: 'Convert PDF documents to editable Microsoft Word DOCX files directly inside your browser without uploading to any remote servers. 100% free, unlimited, and private.',
    heroHeadline: 'Convert PDF to Word DOCX Privately in Seconds',
    overview: 'ZeroCloudify transforms your PDF files into structured, editable Microsoft Word (.docx) documents entirely on your local machine. Because processing is executed client-side via JavaScript parsers, your sensitive contracts, financial records, and private documents never touch the internet.',
    benefits: [
      '100% Zero-Cloud architecture ensures total confidentiality of confidential documents',
      'No email address, no phone number, and no user registration required',
      'Instant extraction of text bodies, paragraphs, headings, and tables',
      'Preserves original paragraph flow and basic text hierarchy',
    ],
    steps: [
      { title: 'Drop your PDF file', desc: 'Drag and drop your PDF into the ZeroCloudify dropzone. The file is held strictly in local RAM.' },
      { title: 'Select Word (DOCX)', desc: 'ZeroCloudify pre-selects DOCX output. You can toggle optional layout preservation.' },
      { title: 'Download Converted File', desc: 'Click Download or save to your local drive instantly with 0ms server latency.' },
    ],
    comparison: [
      { feature: 'Primary Purpose', fromVal: 'Fixed-layout document viewing', toVal: 'Dynamic, editable text editing' },
      { feature: 'Direct Editability', fromVal: 'Read-only / complex annotations', toVal: 'Full inline typing & styling' },
      { feature: 'Client Processing', fromVal: 'PDF-Lib / Stream Parser', toVal: 'OpenXML Document Builder' },
      { feature: 'Cloud Privacy Risk', fromVal: 'Zero (Local execution)', toVal: 'Zero (Local execution)' },
    ],
    faqs: [
      { q: 'Is my confidential PDF document uploaded to any external server?', a: 'Never. ZeroCloudify executes 100% of the extraction and conversion logic directly within your web browser using client-side JavaScript. Zero bytes leave your machine, guaranteeing total privacy and GDPR/HIPAA compliance.' },
      { q: 'Can I convert multi-page PDFs to DOCX?', a: 'Yes. Our local parser processes each page sequentially without browser freezing or memory overflows, assembling the OpenXML structure cleanly in local RAM.' },
      { q: 'Will text formatting, paragraphs, and headings be editable in Microsoft Word?', a: 'Yes! The generated DOCX file formats body paragraphs, headings, bullet lists, and tables into standard Microsoft Word styles compatible with Word, Google Docs, and LibreOffice.' },
      { q: 'Is there a file size limit for PDF conversions?', a: 'No artificial caps or paywalls are imposed. For large multi-hundred megabyte PDFs, our Web Worker memory chunker prevents browser crashes and tab freezes.' },
      { q: 'Does this tool require registration, email, or software installation?', a: 'No registration, email, or plugin is required. You can convert unlimited PDF documents immediately with zero delay, zero queues, and zero watermark stamps.' },
    ],
  },
  {
    slug: 'png-to-webp',
    from: 'png',
    to: 'webp',
    fromLabel: 'PNG',
    toLabel: 'WebP',
    category: 'image',
    title: 'Free PNG to WebP Converter – Reduce Image Size up to 80%',
    metaDescription: 'Convert PNG images to Google WebP format with crisp alpha transparency and 30-80% smaller file sizes. 100% local, instant batch processing.',
    heroHeadline: 'Convert PNG to WebP Online Free & Locally',
    overview: 'WebP is Google modern web graphics format designed to provide lossless and lossy compression for web images. ZeroCloudify converts your heavy PNG assets to ultra-fast WebP images using the Browser Canvas API and hardware-accelerated decoders directly on your device.',
    benefits: [
      'Up to 80% reduction in file size compared to PNG with identical visual fidelity',
      'Maintains full 8-bit alpha transparency channel',
      'Instantaneous batch processing across dozens of images in parallel',
      'Optimizes website Core Web Vitals (Largest Contentful Paint LCP)',
    ],
    steps: [
      { title: 'Select PNG images', desc: 'Drag and drop single or multiple PNG images into the dropzone.' },
      { title: 'Adjust Quality Slider', desc: 'Choose between lossless conversion or adjust the quality slider (recommended: 85-90%).' },
      { title: 'Download WebP or ZIP', desc: 'Save your optimized WebP images individually or as a single combined ZIP archive.' },
    ],
    comparison: [
      { feature: 'Compression Type', fromVal: 'Lossless DEFLATE', toVal: 'Lossless VP8L / Predictive Lossy' },
      { feature: 'Typical File Size', fromVal: '1.8 MB (Baseline)', toVal: '350 KB (~70-80% smaller)' },
      { feature: 'Transparency Support', fromVal: 'Yes (Alpha channel)', toVal: 'Yes (Alpha channel)' },
      { feature: 'Web Browser Support', fromVal: 'Universal (100%)', toVal: 'Modern Browsers (98.5%+)' },
    ],
    faqs: [
      { q: 'Does converting PNG to WebP preserve transparent backgrounds?', a: 'Yes! WebP fully supports 8-bit alpha channel transparency just like PNG, while yielding significantly smaller file sizes (typically 30% to 80% savings).' },
      { q: 'What is the difference between lossless and lossy WebP compression?', a: 'Lossless WebP preserves every pixel with 100% mathematical fidelity (ideal for logos, icons, and diagrams), while lossy WebP achieves maximum compression for photographs and complex artwork.' },
      { q: 'Are WebP images supported across all modern web browsers and devices?', a: 'Yes! WebP is natively supported in Google Chrome, Apple Safari (iOS & macOS), Mozilla Firefox, Microsoft Edge, and modern Android browsers, covering >98.5% of web users.' },
      { q: 'How does converting to WebP improve website SEO and Core Web Vitals?', a: 'Smaller WebP images significantly reduce payload weights, accelerating Largest Contentful Paint (LCP) and First Contentful Paint (FCP), which directly boosts Google SEO rankings.' },
      { q: 'How many PNG files can I convert at once?', a: 'You can drag and drop dozens of PNG files simultaneously. Our Web Worker pipeline encodes multiple images in parallel and packages them into a convenient ZIP archive.' },
    ],
  },
  {
    slug: 'webp-to-jpg',
    from: 'webp',
    to: 'jpg',
    fromLabel: 'WebP',
    toLabel: 'JPG',
    category: 'image',
    title: 'Free WebP to JPG Converter – 100% Client-Side Image Transformation',
    metaDescription: 'Quickly convert WebP images back into standard JPG format for legacy software, printing, and photo editors. No signup, no limits.',
    heroHeadline: 'Convert WebP to JPG Instantaneously',
    overview: 'While WebP is ideal for the modern web, many legacy desktop photo viewers, printers, and design programs still require standard JPEG format. ZeroCloudify rasterizes WebP files to high-quality JPG directly on your GPU/Canvas without any server delay.',
    benefits: [
      'Broadest compatibility with desktop software, social networks, and printers',
      'Adjustable JPEG compression quality (10% to 100%)',
      'Automatic white background fill for transparent WebP pixels',
      'Zero server upload wait times or bandwidth charges',
    ],
    steps: [
      { title: 'Upload WebP file', desc: 'Drag your WebP file or paste it from clipboard.' },
      { title: 'Confirm JPG Format', desc: 'Set desired output resolution and JPEG quality.' },
      { title: 'Save JPG', desc: 'Instantly download your crisp JPEG photo.' },
    ],
    comparison: [
      { feature: 'File Compatibility', fromVal: 'Primarily Web browsers', toVal: 'Universal (Printers, OS, Apps)' },
      { feature: 'Transparency', fromVal: 'Supported', toVal: 'Not supported (Filled with clean white)' },
      { feature: 'Color Depth', fromVal: '24-bit RGB / 32-bit RGBA', toVal: '24-bit RGB' },
    ],
    faqs: [
      { q: 'What happens to transparency when converting WebP to JPG?', a: 'Because the standard JPEG specification does not support alpha transparency channels, any transparent background areas are cleanly rendered over an opaque, solid white background.' },
      { q: 'Can I adjust the output JPG compression quality and resolution?', a: 'Yes! Open Engine Settings to adjust the JPEG quality slider from 10% to 100% (default: 90% for high visual fidelity with modest file size).' },
      { q: 'Why do I need to convert WebP to JPG?', a: 'Many legacy desktop photo viewers, older versions of Photoshop, commercial print kiosks, and social platforms still require standard JPG/JPEG formats.' },
      { q: 'Is the original pixel resolution maintained?', a: 'Yes, ZeroCloudify rasterizes your WebP at 100% native resolution with zero automatic downscaling or blurring.' },
      { q: 'Can I use this WebP to JPG converter completely offline?', a: 'Yes! Once loaded in your browser, the converter works with 0 bytes transferred over the network, allowing you to convert photos even in Airplane Mode.' },
    ],
  },
  {
    slug: 'mp4-to-mp3',
    from: 'mp4',
    to: 'mp3',
    fromLabel: 'MP4',
    toLabel: 'MP3',
    category: 'audio',
    title: 'Free MP4 to MP3 Audio Extractor – 100% Client-Side',
    metaDescription: 'Extract pristine audio from MP4 video files into MP3 or WAV format. Zero server uploads, completely free, and works offline.',
    heroHeadline: 'Extract MP3 Audio from MP4 Videos Locally',
    overview: 'Need to rip speech, podcast audio, or music from a video clip? ZeroCloudify uses the browser Web Audio API to decode video soundtracks and render high-fidelity audio streams straight to your disk without streaming your private video across the internet.',
    benefits: [
      'Extract audio tracks from multi-gigabyte video clips without high upload times',
      'Select custom bitrates: 128 kbps, 192 kbps, 256 kbps, or 320 kbps',
      'Total privacy for personal phone recordings, lectures, and confidential meetings',
      'Works 100% offline once the applet is loaded in your browser',
    ],
    steps: [
      { title: 'Drop your MP4 video', desc: 'Select any MP4, WebM, or MOV video file from your computer or phone.' },
      { title: 'Select MP3 Bitrate', desc: 'Choose between standard 128k or studio-grade 320k audio.' },
      { title: 'Download MP3', desc: 'Your audio track is extracted and saved directly to your Downloads folder.' },
    ],
    comparison: [
      { feature: 'Data Streams', fromVal: 'H.264 / AAC Video & Audio', toVal: 'Audio Stream Only (Pristine)' },
      { feature: 'File Size', fromVal: '150 MB (Typical video)', toVal: '4.5 MB (~97% smaller)' },
      { feature: 'Hardware Acceleration', fromVal: 'GPU Video Decoder', toVal: 'OfflineAudioContext Synthesizer' },
    ],
    faqs: [
      { q: 'Can I extract audio from large 1GB+ MP4 video files?', a: 'Yes! Because video files are decoded locally via hardware acceleration without network uploads, multi-gigabyte files process fast without using any internet data.' },
      { q: 'What audio bitrates and quality levels are supported?', a: 'You can choose between 128 kbps (lightweight), 192 kbps (great for voice memos and podcasts), or 320 kbps (studio-grade fidelity for music).' },
      { q: 'Will my personal meeting, lecture, or family videos remain private?', a: 'Absolutely. ZeroCloudify executes 100% in client-side memory. Your video footage never leaves your personal device.' },
      { q: 'Can I also extract audio from WebM or MOV video clips?', a: 'Yes! ZeroCloudify supports MP4, WebM, and Apple MOV containers, converting audio tracks into MP3, WAV, or OGG streams.' },
      { q: 'How do I download the converted MP3 files?', a: 'Once extraction finishes, click "Download" to save the MP3 directly to your device, or download all queued audio tracks as a single ZIP.' },
    ],
  },
  {
    slug: 'docx-to-pdf',
    from: 'docx',
    to: 'pdf',
    fromLabel: 'Word (DOCX)',
    toLabel: 'PDF',
    category: 'document',
    title: 'Free Word to PDF Converter – Private Client-Side Document Publishing',
    metaDescription: 'Convert Microsoft Word .docx files to polished PDF documents locally in your browser. Lock layout and fonts without sharing files with third parties.',
    heroHeadline: 'Convert DOCX to PDF with 100% Privacy',
    overview: 'Convert Word documents to universally readable PDFs with guaranteed privacy. ZeroCloudify parses OpenXML structures locally, constructing standard vector PDF pages using pdf-lib.',
    benefits: [
      'Locks font styling, layout margins, and document formatting',
      'Zero corporate leaks: NDAs, resumes, and legal briefs remain in memory',
      'Includes optional serverless fallback engine for heavy enterprise layouts',
      'Zero cost, no daily limits, and no watermark stamps',
    ],
    steps: [
      { title: 'Drop your DOCX file', desc: 'Select your Word document from your desktop or phone storage.' },
      { title: 'Configure Page Layout', desc: 'Choose A4 or Letter orientation and margin preferences.' },
      { title: 'Save Clean PDF', desc: 'Generate and download your publication-ready PDF in one click.' },
    ],
    comparison: [
      { feature: 'Portability', fromVal: 'Requires Word/Office suite', toVal: 'Universal PDF reader on all devices' },
      { feature: 'Layout Lock', fromVal: 'Varies across Word versions', toVal: 'Pixel-locked across all screens' },
      { feature: 'Signatures & Print', fromVal: 'Prone to font shifts', toVal: 'Print & signature ready' },
    ],
    faqs: [
      { q: 'Will ZeroCloudify put a watermark on my PDF?', a: 'No! Unlike commercial converters that hold your documents hostage or watermark them unless you pay, ZeroCloudify is 100% free and never stamps your work.' },
      { q: 'Will fonts, headings, and paragraph margins be preserved in the PDF?', a: 'Yes. The document parser reads OpenXML paragraph hierarchies, line heights, and styles to generate clean, vector-rendered PDF pages formatted for standard A4 and Letter page sizes.' },
      { q: 'Is it safe to convert confidential contracts, resumes, and financial reports?', a: 'Yes. Because conversion is performed locally in browser memory, no legal briefs, employment contracts, or financial spreadsheets ever touch third-party servers.' },
      { q: 'Can I convert multiple Word documents to PDF at the same time?', a: 'Yes. You can drag and drop multiple DOCX files simultaneously. Each document is queued and processed locally, and you can download all converted PDFs as a single ZIP archive.' },
      { q: 'Do I need Microsoft Word or Office installed on my computer?', a: 'No software or plugins are required. ZeroCloudify runs entirely in any modern web browser on Windows, macOS, Linux, ChromeOS, iOS, and Android.' },
    ],
  },
  {
    slug: 'csv-to-json',
    from: 'csv',
    to: 'json',
    fromLabel: 'CSV',
    toLabel: 'JSON',
    category: 'data',
    title: 'Free CSV to JSON Converter – Instant Client-Side Tabular Parser',
    metaDescription: 'Transform CSV spreadsheets and comma-separated datasets into formatted JSON arrays and objects. 100% private, supports large datasets.',
    heroHeadline: 'Convert CSV to JSON Instantly in Your Browser',
    overview: 'ZeroCloudify transforms tabular data from Excel, Google Sheets, or database dumps into structured, formatted JSON objects. Featuring automatic delimiter detection (comma, tab, semicolon) and type inference.',
    benefits: [
      'Automatic header row detection and key-value object generation',
      'Smart type casting for numbers, booleans, and null values',
      'Handles huge datasets without browser memory choking',
      'Instant copy-to-clipboard or file download',
    ],
    steps: [
      { title: 'Upload CSV File', desc: 'Drop your .csv file or paste raw spreadsheet rows.' },
      { title: 'Inspect JSON Preview', desc: 'Preview the formatted output live in the interactive viewer.' },
      { title: 'Download or Copy', desc: 'Save as .json or copy the parsed data directly to your clipboard.' },
    ],
    comparison: [
      { feature: 'Structure', fromVal: 'Flat rows and columns', toVal: 'Nested objects and typed arrays' },
      { feature: 'Developer Friendliness', fromVal: 'Requires manual parsing', toVal: 'Directly consumable via APIs' },
      { feature: 'Delimiter Handling', fromVal: 'Comma, Semicolon, Tab', toVal: 'Standardized JSON string' },
    ],
    faqs: [
      { q: 'Does this handle custom delimiters like tabs, semicolons, and pipes?', a: 'Yes! The parser automatically sniffs the file structure to detect comma (,), semicolon (;), tab (\\t), and pipe (|) delimiters without requiring manual configuration.' },
      { q: 'How does the converter handle numbers, booleans, and null values?', a: 'Numeric strings, boolean flags ("true" / "false"), and empty fields are automatically parsed into native typed JSON values instead of plain strings.' },
      { q: 'Can I convert huge CSV files with tens of thousands of rows?', a: 'Yes! The parser uses streaming line-by-line processing to parse large datasets quickly without locking up your browser tab.' },
      { q: 'Is my customer data or financial spreadsheet kept private?', a: '100% private. All parsing and object compilation happens inside your browser V8 engine. No database records or customer lists are ever sent to an external server.' },
      { q: 'Can I copy the resulting JSON directly to my clipboard?', a: 'Yes! You can preview the formatted JSON output, copy it to your clipboard with one click, or download it as a formatted .json file.' },
    ],
  },
  {
    slug: 'svg-to-png',
    from: 'svg',
    to: 'png',
    fromLabel: 'SVG',
    toLabel: 'PNG',
    category: 'image',
    title: 'Free SVG to PNG Vector Rasterizer – High-DPI Resolution Scaling',
    metaDescription: 'Convert vector SVG illustrations and logos into high-resolution transparent PNG images at 1x, 2x, 4x scale or custom pixel dimensions.',
    heroHeadline: 'Convert SVG to High-Resolution PNG with Transparency',
    overview: 'Render scalable vector graphics into crisp, transparent PNG images at any resolution. ZeroCloudify allows you to export icons, logos, and UI illustrations at retina 2x, 4x, or custom dimensions without raster blur.',
    benefits: [
      'Crisp anti-aliased vector rendering at arbitrary DPI scales',
      'Preserves full alpha transparency channel',
      'Instant client-side canvas rasterization with zero cloud latency',
    ],
    steps: [
      { title: 'Drop SVG File', desc: 'Drop any valid SVG markup file or logo.' },
      { title: 'Set Target Scale', desc: 'Choose 1x, 2x, 4x retina scale or specify custom width/height.' },
      { title: 'Download Transparent PNG', desc: 'Save your crisp PNG image immediately.' },
    ],
    comparison: [
      { feature: 'Graphics Model', fromVal: 'Scalable Math Vectors', toVal: 'Fixed Raster Pixels' },
      { feature: 'Ideal Usage', fromVal: 'Web icons, responsive logos', toVal: 'Social banners, legacy editors, gaming assets' },
    ],
    faqs: [
      { q: 'Can I export SVGs at high-resolution (Retina 2x, 4x, or 8K)?', a: 'Yes! Because SVG is math-based vector markup, you can render it at 2x, 4x, or arbitrary custom pixel dimensions for crisp, anti-aliased results without pixelation.' },
      { q: 'Does the output PNG preserve alpha transparency?', a: 'Yes! The vector rasterizer preserves all transparent backgrounds, gradients, and semi-transparent alpha masks with full 32-bit color precision.' },
      { q: 'Are CSS styles, embedded fonts, and vector paths supported?', a: 'Yes. Standard SVG elements including paths, polygons, gradients, inline CSS styling, and viewBox definitions are rendered accurately via the browser graphics pipeline.' },
      { q: 'Can I batch convert an entire set of SVG icons to PNG?', a: 'Yes! Drag and drop dozens of SVG icons into the queue. They will all be rasterized in parallel and ready for batch download as a ZIP archive.' },
      { q: 'Do I need graphic design software like Illustrator or Inkscape?', a: 'No software is needed. ZeroCloudify performs hardware-accelerated vector rendering directly inside your browser.' },
    ],
  },
  {
    slug: 'json-to-csv',
    from: 'json',
    to: 'csv',
    fromLabel: 'JSON',
    toLabel: 'CSV',
    category: 'data',
    title: 'Free JSON to CSV Converter – Flatten Objects to Spreadsheets',
    metaDescription: 'Convert JSON arrays and nested API payloads into clean CSV tables for Excel, Google Sheets, and data analysis. 100% client-side.',
    heroHeadline: 'Convert JSON Objects into Excel-Ready CSV',
    overview: 'Extract structured JSON data into clean tabular CSV files. Ideal for developers, analysts, and marketers importing API responses into Excel or spreadsheet tools.',
    benefits: [
      'Flattens nested keys into clean dot-notated column headers',
      'RFC 4180 compliant CSV formatting with proper quotes and escaping',
      'Handles arrays of heterogeneous objects seamlessly',
    ],
    steps: [
      { title: 'Drop JSON File', desc: 'Upload your JSON file or paste API response payload.' },
      { title: 'Auto-Generate Columns', desc: 'The parser extracts all unique object keys as table headers.' },
      { title: 'Download CSV', desc: 'Open directly in Excel, Google Sheets, or Numbers.' },
    ],
    comparison: [
      { feature: 'Data Hierarchy', fromVal: 'Deeply nested tree structure', toVal: '2D flat tabular grid' },
      { feature: 'Spreadsheet Support', fromVal: 'Requires complex PowerQuery', toVal: 'Opens natively in 1 click' },
    ],
    faqs: [
      { q: 'How does the converter handle deeply nested JSON objects?', a: 'Nested objects are automatically flattened using dot-notation headers (for example, "user.address.city" and "user.profile.age"), creating clean tabular columns for spreadsheet editors.' },
      { q: 'Will the generated CSV open cleanly in Microsoft Excel and Google Sheets?', a: 'Yes! The converter follows RFC 4180 standards with proper double-quote escaping and UTF-8 encoding so international characters and commas inside fields display properly.' },
      { q: 'What happens if some JSON objects have different keys or missing properties?', a: 'The parser scans the entire dataset to build a comprehensive union of all unique keys, filling missing properties with empty cells to keep columns aligned.' },
      { q: 'Is my proprietary JSON API response or database dump secure?', a: 'Completely secure. The conversion runs entirely in local memory with zero network requests, keeping API keys, customer lists, and database rows private.' },
      { q: 'Can I convert arrays of primitives or simple key-value maps?', a: 'Yes, both structured arrays of objects and simple key-value dictionaries can be transformed into clean two-column or multi-column CSV spreadsheets.' },
    ],
  },
  {
    slug: 'jpg-to-png',
    from: 'jpg',
    to: 'png',
    fromLabel: 'JPG',
    toLabel: 'PNG',
    category: 'image',
    title: 'Free JPG to PNG Converter – Lossless Graphic Conversion',
    metaDescription: 'Convert JPEG photos into PNG format with zero quality loss. High-speed client-side image processing with batch capabilities.',
    heroHeadline: 'Convert JPG to Lossless PNG Online Free',
    overview: 'Transform standard JPEG images into lossless PNG graphics. Ideal for editing, layering in graphic software, and preventing iterative JPEG compression artifacts.',
    benefits: [
      'Stops generational compression loss during repeated edits',
      'Prepares images for transparency masking and composition',
      'Batch conversion of hundreds of photos in parallel',
    ],
    steps: [
      { title: 'Upload JPGs', desc: 'Drag and drop your JPEG files into the window.' },
      { title: 'Process Locally', desc: 'Canvas hardware decodes and re-encodes as lossless PNG.' },
      { title: 'Save All', desc: 'Download individual files or grab all in a single ZIP.' },
    ],
    comparison: [
      { feature: 'Compression', fromVal: 'Lossy DCT', toVal: 'Lossless Deflate' },
      { feature: 'Generation Loss', fromVal: 'Degrades with every save', toVal: 'Zero degradation' },
    ],
    faqs: [
      { q: 'Does converting JPG to PNG increase the image quality?', a: 'While it cannot restore fine details lost during original lossy JPEG compression, converting to PNG stops any further quality degradation and eliminates compression artifacts during future edits.' },
      { q: 'Why should I convert JPG photos to PNG format?', a: 'PNG uses lossless DEFLATE compression. It is ideal for graphic design, photo layering, adding transparency masks, creating overlays, and saving images without repeated JPEG degradation.' },
      { q: 'Can I add a transparent background after converting to PNG?', a: 'Yes. Once converted to PNG, the image supports an 8-bit alpha channel, allowing you to use photo editing software to remove backgrounds or apply transparency.' },
      { q: 'Is color profile metadata (sRGB / Display P3) preserved?', a: 'Yes. Canvas decoders preserve the image dynamic color gamut, ensuring faithful color reproduction on all displays.' },
      { q: 'How fast is batch JPG to PNG conversion?', a: 'Because processing leverages your device GPU and multi-core CPU via Web Workers, dozens of photos convert in just a few seconds.' },
    ],
  },
  {
    slug: 'pdf-to-txt',
    from: 'pdf',
    to: 'txt',
    fromLabel: 'PDF',
    toLabel: 'Plain Text (TXT)',
    category: 'document',
    title: 'Free PDF to Text (TXT) Extractor – Fast & Private Client Extraction',
    metaDescription: 'Extract raw clean text from PDF documents without uploading to remote clouds. Ideal for NLP, AI prompts, and notes.',
    heroHeadline: 'Extract Plain Text from PDF Files Locally',
    overview: 'Strip away layout, graphics, and styling to extract clean, raw textual content from any PDF file. Perfect for feeding documents into AI models like Gemini, ChatGPT, or local text summarizers.',
    benefits: [
      'Extracts text streams page by page without layout clutter',
      'Zero bytes uploaded to remote cloud APIs',
      'Instant copy-to-clipboard or plain text file download',
    ],
    steps: [
      { title: 'Drop PDF File', desc: 'Add any PDF file to extract text from.' },
      { title: 'Local Parser Runs', desc: 'Extracts textual streams from document objects.' },
      { title: 'Download TXT', desc: 'Save clean text or copy directly to clipboard.' },
    ],
    comparison: [
      { feature: 'Layout Complexity', fromVal: 'Heavy visual vectors & fonts', toVal: 'Zero formatting overhead' },
      { feature: 'AI / LLM Readiness', fromVal: 'Requires OCR / parsing token costs', toVal: 'Ready for instant context prompt' },
    ],
    faqs: [
      { q: 'Can I copy the extracted text straight into AI tools like ChatGPT, Gemini, or Claude?', a: 'Yes! Once extraction finishes, you can preview the clean text, copy it directly to your clipboard, or save it as a .txt file ready to paste into LLM prompts.' },
      { q: 'How does ZeroCloudify handle multi-column layouts and headers in PDFs?', a: 'The text extraction engine parses text streams sequentially, stripping away graphic backgrounds, margin decorations, and formatting artifacts to leave clean text.' },
      { q: 'Is my confidential document or legal contract safe from being scraped?', a: '100% safe. ZeroCloudify operates with zero cloud servers. Your document text is processed entirely inside your browser and is never stored, logged, or transmitted.' },
      { q: 'Does it support international characters, accents, and non-English scripts?', a: 'Yes. The text extractor outputs standard UTF-8 encoded text supporting Latin, Cyrillic, Greek, Asian, Arabic, and Unicode character sets.' },
      { q: 'Can I extract text from scanned image-only PDFs without OCR?', a: 'Text-based PDFs with digital font streams extract instantly. For scanned image-only PDFs, ensure the document contains searchable text or OCR layers.' },
    ],
  },
  {
    slug: 'wav-to-mp3',
    from: 'wav',
    to: 'mp3',
    fromLabel: 'WAV',
    toLabel: 'MP3',
    category: 'audio',
    title: 'Free WAV to MP3 Converter – Compress Studio Audio up to 90%',
    metaDescription: 'Convert studio uncompressed WAV recordings to compact MP3 files. Save storage space while preserving dynamic audio range.',
    heroHeadline: 'Compress Studio WAV Audio to MP3 Locally',
    overview: 'Studio WAV files can easily exceed 50 MB for a single song. ZeroCloudify converts uncompressed PCM audio into high-fidelity MP3 at 192k or 320k, shrinking the file footprint by 90% without audible degradation.',
    benefits: [
      'Reduce file size by up to 90% with near-transparent fidelity',
      'Selectable bitrates from 128 kbps to 320 kbps',
      'Zero cloud uploads keep voice memos and musical demos private',
    ],
    steps: [
      { title: 'Upload WAV Track', desc: 'Drop your uncompressed audio recording.' },
      { title: 'Choose Bitrate', desc: 'Select 192 kbps for podcasting or 320 kbps for music.' },
      { title: 'Download MP3', desc: 'Save your compressed audio track immediately.' },
    ],
    comparison: [
      { feature: 'Encoding', fromVal: 'Linear PCM Uncompressed', toVal: 'Psychoacoustic Perceptual Coding' },
      { feature: 'File Size', fromVal: '50 MB (Typical)', toVal: '5 MB (~90% savings)' },
    ],
    faqs: [
      { q: 'Will my audio lose noticeable quality when converting WAV to MP3?', a: 'At 320 kbps or 256 kbps, high-fidelity MP3 compression is virtually indistinguishable from uncompressed WAV for human ears, while reducing file size by up to 90%.' },
      { q: 'What bitrate should I choose for voice vs music?', a: 'We recommend 128 kbps or 192 kbps for voice memos, podcasts, and audiobooks (smaller file size), and 320 kbps for music tracks and studio recordings (maximum dynamic range).' },
      { q: 'Are stereo channels and sample rates (44.1 kHz / 48 kHz) preserved?', a: 'Yes. The Web Audio pipeline preserves stereo channel separation and studio sampling frequencies during encoding.' },
      { q: 'Why convert WAV to MP3?', a: 'Uncompressed WAV files are massive (often 40-60 MB per song). Converting to MP3 makes files easy to email, upload, stream on mobile devices, and store in limited space.' },
      { q: 'Can I convert voice recordings and song stems privately?', a: 'Yes. All audio encoding happens locally using the browser audio processing engine, so your unreleased music tracks and private recordings remain strictly confidential.' },
    ],
  },
  {
    slug: 'markdown-to-html',
    from: 'md',
    to: 'html',
    fromLabel: 'Markdown (MD)',
    toLabel: 'HTML',
    category: 'document',
    title: 'Free Markdown to HTML Converter – Clean Web Markup Generator',
    metaDescription: 'Convert GitHub-flavored Markdown documents into semantic, responsive HTML markup. 100% client-side with instant live preview.',
    heroHeadline: 'Convert Markdown to Semantic HTML Online',
    overview: 'Convert Markdown documentation, blog posts, and notes into clean HTML5 with semantic tags for headings, code blocks, lists, and tables.',
    benefits: [
      'Full GitHub Flavored Markdown (GFM) support',
      'Generates clean HTML5 without boilerplate bloat',
      'Instant copy to clipboard or downloadable .html file',
    ],
    steps: [
      { title: 'Drop .md File', desc: 'Upload your markdown file or write directly in the editor.' },
      { title: 'Inspect HTML Output', desc: 'Live preview rendered HTML alongside source code.' },
      { title: 'Download HTML', desc: 'Export as standalone HTML file or copy snippet.' },
    ],
    comparison: [
      { feature: 'Authoring Syntax', fromVal: 'Minimalist plain-text symbols', toVal: 'Structured HTML tags' },
      { feature: 'Web Rendering', fromVal: 'Requires compiler / parser', toVal: 'Native browser display' },
    ],
    faqs: [
      { q: 'Does this converter support GitHub Flavored Markdown (GFM)?', a: 'Yes! It supports tables, task lists, strikethrough (~~text~~), fenced code blocks with language syntax, blockquotes, and autolinks.' },
      { q: 'Can I export the converted HTML as a complete webpage or an embeddable snippet?', a: 'Both! You can copy the clean HTML fragment directly to your clipboard for CMS pasting (WordPress, Ghost, Webflow) or download a complete HTML5 document file.' },
      { q: 'How are code blocks and inline code formatted?', a: 'Code fences are transformed into standard semantic <pre><code class="language-..."> elements, ready for styling with Prism.js, Highlight.js, or Tailwind CSS.' },
      { q: 'Is the generated HTML clean and free of proprietary bloat?', a: 'Yes. ZeroCloudify generates clean, semantic HTML5 without inline junk styles, tracker scripts, or proprietary metadata tags.' },
      { q: 'Can I preview the rendered HTML live before downloading?', a: 'Yes! ZeroCloudify includes an interactive preview modal that allows you to inspect the rendered markup visually or examine raw source tags.' },
    ],
  },
];

// Helper to look up a conversion pair by slug
export function getConversionPair(slug: string): ConversionPair | undefined {
  return POPULAR_CONVERSION_PAIRS.find(p => p.slug === slug);
}

// Generate all possible conversion pairs dynamically
export function getAllAvailablePairs(): { from: string; to: string; slug: string; category: FileCategory }[] {
  const pairs: { from: string; to: string; slug: string; category: FileCategory }[] = [];
  
  for (const [fromKey, meta] of Object.entries(SUPPORTED_FORMATS)) {
    for (const toKey of meta.supportedTargets) {
      if (fromKey !== toKey) {
        pairs.push({
          from: fromKey,
          to: toKey,
          slug: `${fromKey}-to-${toKey}`,
          category: meta.category,
        });
      }
    }
  }

  return pairs;
}

// Generate 5 rich, contextual FAQs for any conversion pair
export function generatePairFaqs(
  from: string,
  to: string,
  fromMeta: { label: string; category: FileCategory },
  toMeta: { label: string; category: FileCategory }
): { q: string; a: string }[] {
  const fromName = fromMeta.label;
  const toName = toMeta.label;
  const category = fromMeta.category;

  const faqs: { q: string; a: string }[] = [];

  // FAQ 1: Privacy & Zero Cloud Uploads
  faqs.push({
    q: `Are my ${fromName} files uploaded to any external server during ${toName} conversion?`,
    a: `Never. ZeroCloudify executes 100% of the conversion logic directly within your web browser using client-side JavaScript, WebAssembly, and local hardware decoders. Zero bytes leave your device, ensuring total privacy for sensitive, confidential, and proprietary documents.`,
  });

  // FAQ 2: Category & Format specific conversion behavior
  if (category === 'image') {
    faqs.push({
      q: `How does converting ${fromName} to ${toName} affect image quality and transparency?`,
      a: `ZeroCloudify decodes ${fromName} at 100% native pixel resolution. Alpha channel transparency is preserved whenever supported by ${toName} (such as PNG or WebP). If ${toName} does not support transparency (like JPG), transparent regions are cleanly rendered over an opaque white background.`,
    });
  } else if (category === 'audio') {
    faqs.push({
      q: `What audio sample rate and bitrate are used when converting ${fromName} to ${toName}?`,
      a: `The audio engine extracts streams using the browser Web Audio API, preserving sample rates (44.1 kHz / 48 kHz) and stereo channels. You can configure target bitrates from 128 kbps up to 320 kbps in Engine Settings.`,
    });
  } else if (category === 'video') {
    faqs.push({
      q: `Can I extract or transcode large ${fromName} video files without lag?`,
      a: `Yes! Because processing utilizes your device internal GPU and multi-core CPU without uploading across the network, multi-gigabyte ${fromName} files convert rapidly with zero internet bandwidth consumption.`,
    });
  } else if (category === 'data') {
    faqs.push({
      q: `How does the parser handle schema structures and field types between ${fromName} and ${toName}?`,
      a: `The parser automatically analyzes headers, delimiters, and data trees, applying type casting for numbers, booleans, and null fields while escaping special characters to produce standard-compliant ${toName} output.`,
    });
  } else {
    faqs.push({
      q: `Will document formatting and text layout be preserved when converting ${fromName} to ${toName}?`,
      a: `Yes. The converter extracts body paragraphs, headings, bullet lists, and character encoding, structuring them into compliant ${toName} output suitable for reading, printing, and downstream editing.`,
    });
  }

  // FAQ 3: Compatibility & Software
  faqs.push({
    q: `Where can I open, edit, or view the converted ${toName} (.${to}) file?`,
    a: `The generated .${to} file adheres to international open standards. It can be opened natively in popular desktop applications, mobile apps, web browsers, and cloud office suites without requiring proprietary third-party software.`,
  });

  // FAQ 4: Batch processing & File size limits
  faqs.push({
    q: `Can I batch convert multiple ${fromName} files to ${toName} at once?`,
    a: `Yes! You can drag and drop multiple files simultaneously. Our Web Worker queue processes items concurrently to maintain smooth browser performance. You can download files individually or bundle everything into a single ZIP archive with one click.`,
  });

  // FAQ 5: Offline capability & Zero setup
  faqs.push({
    q: `Does this ${fromName} to ${toName} converter work completely offline?`,
    a: `Yes. Once the web app is loaded in your browser, you can disconnect your internet or switch to Airplane Mode. The conversion engine runs entirely on client-side technology with zero dependencies on remote servers.`,
  });

  return faqs;
}

// Find default or synthetic conversion pair metadata
export function getOrSynthesizePair(from: string, to: string): ConversionPair {
  const slug = `${from}-to-${to}`;
  const existing = getConversionPair(slug);
  if (existing) {
    // Ensure that even existing pairs always have at least 4-5 rich FAQs
    if (!existing.faqs || existing.faqs.length < 3) {
      const fromMeta = SUPPORTED_FORMATS[existing.from] || { label: existing.from.toUpperCase(), category: existing.category };
      const toMeta = SUPPORTED_FORMATS[existing.to] || { label: existing.to.toUpperCase(), category: existing.category };
      return {
        ...existing,
        faqs: generatePairFaqs(existing.from, existing.to, fromMeta, toMeta),
      };
    }
    return existing;
  }

  const fromMeta = SUPPORTED_FORMATS[from] || { label: from.toUpperCase(), category: 'document' as FileCategory };
  const toMeta = SUPPORTED_FORMATS[to] || { label: to.toUpperCase(), category: 'document' as FileCategory };

  return {
    slug,
    from,
    to,
    fromLabel: fromMeta.label,
    toLabel: toMeta.label,
    category: fromMeta.category,
    title: `Free ${fromMeta.label} to ${toMeta.label} Converter – 100% Client-Side`,
    metaDescription: `Convert ${fromMeta.label} files to ${toMeta.label} online for free. 100% private, client-side processing directly in your browser. Zero cloud uploads.`,
    heroHeadline: `Convert ${fromMeta.label} to ${toMeta.label} Privately`,
    overview: `ZeroCloudify processes ${fromMeta.label} to ${toMeta.label} conversion entirely on your local device. No data is ever sent to external cloud servers, guaranteeing complete privacy and zero wait times.`,
    benefits: [
      '100% Client-Side Privacy: Your files never leave your browser',
      'No email, registration, or credit card required',
      'Instant local processing powered by Web Workers & WebAssembly',
      'Unlimited batch conversions with zero daily usage limits',
    ],
    steps: [
      { title: `Select your ${fromMeta.label} file`, desc: `Drop your ${fromMeta.label} file into the ZeroCloudify dropzone.` },
      { title: `Select ${toMeta.label} as output`, desc: `Confirm ${toMeta.label} format and adjust any custom settings.` },
      { title: 'Download Converted File', desc: 'Instantly download your converted file with 0ms server latency.' },
    ],
    comparison: [
      { feature: 'Format Standard', fromVal: fromMeta.label, toVal: toMeta.label },
      { feature: 'Privacy Level', fromVal: '100% Local (In-Memory)', toVal: '100% Local (In-Memory)' },
      { feature: 'Cloud Upload Requirement', fromVal: 'Zero Bytes Uploaded', toVal: 'Zero Bytes Uploaded' },
    ],
    faqs: generatePairFaqs(from, to, fromMeta, toMeta),
  };
}
