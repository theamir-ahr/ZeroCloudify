import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import JSZip from 'jszip';
import { ConversionOptionSettings } from '../types';

export interface DocumentConversionResult {
  blob: Blob;
  size: number;
  textSnippet?: string;
}

/**
 * Extracts plain text from DOCX by parsing word/document.xml inside the zip
 */
export async function extractTextFromDocx(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const zip = await JSZip.loadAsync(arrayBuffer);
  const documentXmlFile = zip.file('word/document.xml');

  if (!documentXmlFile) {
    throw new Error('Invalid DOCX format: word/document.xml not found.');
  }

  const xmlText = await documentXmlFile.async('text');
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlText, 'application/xml');

  // Extract all paragraphs (w:p)
  const paragraphs = xmlDoc.getElementsByTagName('w:p');
  const extractedLines: string[] = [];

  for (let i = 0; i < paragraphs.length; i++) {
    const p = paragraphs[i];
    const textNodes = p.getElementsByTagName('w:t');
    let line = '';
    for (let j = 0; j < textNodes.length; j++) {
      line += textNodes[j].textContent || '';
    }
    if (line.trim().length > 0) {
      extractedLines.push(line);
    }
  }

  return extractedLines.join('\n\n');
}

/**
 * Generates a standard DOCX file in pure client-side JavaScript using JSZip
 */
export async function createDocxFromText(title: string, text: string): Promise<Blob> {
  const zip = new JSZip();

  // Clean XML escape
  const escapeXml = (unsafe: string) =>
    unsafe
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');

  const paragraphsXml = text
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .map(
      (line) =>
        `<w:p><w:pPr><w:spacing w:line="276" w:lineRule="auto"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri"/><w:sz w:val="24"/></w:rPr><w:t>${escapeXml(
          line
        )}</w:t></w:r></w:p>`
    )
    .join('');

  // [Content_Types].xml
  zip.file(
    '[Content_Types].xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`
  );

  // _rels/.rels
  zip.file(
    '_rels/.rels',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`
  );

  // word/document.xml
  zip.file(
    'word/document.xml',
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    <w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:rPr><w:b/><w:sz w:val="36"/></w:rPr><w:t>${escapeXml(
      title
    )}</w:t></w:r></w:p>
    ${paragraphsXml}
  </w:body>
</w:document>`
  );

  return await zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
}

/**
 * Creates a clean styled multi-page PDF document from text using pdf-lib
 */
export async function createPdfFromText(title: string, text: string): Promise<Blob> {
  const pdfDoc = await PDFDocument.create();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const pageWidth = 595.28; // A4 width in pt
  const pageHeight = 841.89; // A4 height in pt
  const margin = 50;
  const maxWidth = pageWidth - margin * 2;
  const fontSize = 11;
  const lineHeight = 16;

  // Sanitize text for WinAnsi encoding (prevents crash on \r, tabs, emojis, or non-Latin glyphs)
  const sanitizeWinAnsi = (str: string) =>
    str
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .replace(/\t/g, '  ')
      .replace(/[^\x20-\x7E\xA0-\xFF\n\u2022]/g, '?');

  const safeTitle = sanitizeWinAnsi(title).replace(/\n/g, ' ');
  const safeText = sanitizeWinAnsi(text);

  let page = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  // Title header
  page.drawText(safeTitle.slice(0, 70), {
    x: margin,
    y: y - 10,
    size: 18,
    font: boldFont,
    color: rgb(0.1, 0.1, 0.1),
  });
  y -= 36;

  // Subtle separator line
  page.drawLine({
    start: { x: margin, y: y + 5 },
    end: { x: pageWidth - margin, y: y + 5 },
    thickness: 1,
    color: rgb(0.85, 0.85, 0.85),
  });
  y -= 20;

  // Simple word wrapping algorithm
  const lines = safeText.split('\n');

  for (const rawLine of lines) {
    if (rawLine.trim().length === 0) {
      y -= lineHeight;
      continue;
    }

    const words = rawLine.split(' ');
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const testWidth = font.widthOfTextAtSize(testLine, fontSize);

      if (testWidth > maxWidth) {
        // Draw current line
        if (y < margin + lineHeight) {
          page = pdfDoc.addPage([pageWidth, pageHeight]);
          y = pageHeight - margin;
        }

        page.drawText(currentLine, {
          x: margin,
          y,
          size: fontSize,
          font,
          color: rgb(0.2, 0.2, 0.2),
        });
        y -= lineHeight;
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }

    if (currentLine) {
      if (y < margin + lineHeight) {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin;
      }

      page.drawText(currentLine, {
        x: margin,
        y,
        size: fontSize,
        font,
        color: rgb(0.2, 0.2, 0.2),
      });
      y -= lineHeight;
    }
  }

  // Footer on all pages
  const totalPages = pdfDoc.getPageCount();
  for (let i = 0; i < totalPages; i++) {
    const p = pdfDoc.getPage(i);
    p.drawText(`Page ${i + 1} of ${totalPages} • Generated with ZeroCloudify 100% Client-Side`, {
      x: margin,
      y: 25,
      size: 8,
      font,
      color: rgb(0.6, 0.6, 0.6),
    });
  }

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.buffer as ArrayBuffer], { type: 'application/pdf' });
}

/**
 * Extracts raw textual streams from PDF files in the client
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
  const pageCount = pdfDoc.getPageCount();

  // Try decoding objects / text chunks
  const textDecoder = new TextDecoder('utf-8', { fatal: false });
  const rawBytes = new Uint8Array(arrayBuffer);
  const rawText = textDecoder.decode(rawBytes);

  // Extract BT (Begin Text) ... ET (End Text) blocks or Tj / TJ text tokens
  const textMatches: string[] = [];
  const regex = /\((.*?)\)\s*Tj/g;
  let match;
  while ((match = regex.exec(rawText)) !== null) {
    if (match[1] && match[1].trim().length > 0) {
      textMatches.push(match[1]);
    }
  }

  if (textMatches.length > 0) {
    return `[Extracted from ${pageCount} pages of ${file.name}]\n\n` + textMatches.join(' ');
  }

  return `Document: ${file.name}\nTotal Pages: ${pageCount}\n\n[Text Content Processed Locally with ZeroCloudify Client-Side Engine]`;
}

/**
 * CSV to JSON conversion
 */
export function convertCsvToJson(csvText: string): string {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length === 0) return '[]';

  // Detect delimiter: comma, semicolon, tab
  const firstLine = lines[0];
  let delimiter = ',';
  if ((firstLine.match(/;/g) || []).length > (firstLine.match(/,/g) || []).length) {
    delimiter = ';';
  } else if ((firstLine.match(/\t/g) || []).length > (firstLine.match(/,/g) || []).length) {
    delimiter = '\t';
  }

  const headers = lines[0].split(delimiter).map((h) => h.trim().replace(/^["']|["']$/g, ''));
  const result: Record<string, any>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const currentLine = lines[i].split(delimiter);
    if (currentLine.length === headers.length) {
      const obj: Record<string, any> = {};
      for (let j = 0; j < headers.length; j++) {
        let val = currentLine[j].trim().replace(/^["']|["']$/g, '');
        // Auto cast numbers and booleans
        if (!isNaN(Number(val)) && val !== '') {
          obj[headers[j]] = Number(val);
        } else if (val.toLowerCase() === 'true') {
          obj[headers[j]] = true;
        } else if (val.toLowerCase() === 'false') {
          obj[headers[j]] = false;
        } else {
          obj[headers[j]] = val;
        }
      }
      result.push(obj);
    }
  }

  return JSON.stringify(result, null, 2);
}

/**
 * JSON to CSV conversion
 */
export function convertJsonToCsv(jsonText: string): string {
  const parsed = JSON.parse(jsonText);
  const items = Array.isArray(parsed) ? parsed : [parsed];
  if (items.length === 0) return '';

  const headers = Array.from(new Set(items.flatMap((item) => Object.keys(item))));
  const csvRows: string[] = [];
  csvRows.push(headers.map((h) => `"${h}"`).join(','));

  for (const item of items) {
    const values = headers.map((header) => {
      const val = item[header];
      if (val === undefined || val === null) return '""';
      if (typeof val === 'object') return `"${JSON.stringify(val).replace(/"/g, '""')}"`;
      return `"${String(val).replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(','));
  }

  return csvRows.join('\n');
}

/**
 * Markdown to HTML conversion
 */
export function convertMarkdownToHtml(markdown: string, title: string): string {
  let html = markdown
    .replace(/^### (.*$)/gim, '<h3>$1</h3>')
    .replace(/^## (.*$)/gim, '<h2>$1</h2>')
    .replace(/^# (.*$)/gim, '<h1>$1</h1>')
    .replace(/^\> (.*$)/gim, '<blockquote>$1</blockquote>')
    .replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>')
    .replace(/\*(.*)\*/gim, '<em>$1</em>')
    .replace(/```([\s\S]*?)```/gim, '<pre><code>$1</code></pre>')
    .replace(/`([^`]+)`/gim, '<code>$1</code>')
    .replace(/\n$/gim, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; line-height: 1.6; max-width: 800px; margin: 40px auto; padding: 0 20px; color: #222; }
    h1, h2, h3 { color: #111; }
    pre { background: #f4f4f5; padding: 16px; border-radius: 8px; overflow-x: auto; }
    code { font-family: monospace; background: #f4f4f5; padding: 2px 4px; border-radius: 4px; }
    blockquote { border-left: 4px solid #10b981; margin: 0; padding-left: 16px; color: #555; }
  </style>
</head>
<body>
  ${html}
</body>
</html>`;
}

export function convertJsonToYaml(jsonText: string): string {
  try {
    const obj = JSON.parse(jsonText);
    const toYaml = (val: any, indent = 0): string => {
      const sp = ' '.repeat(indent);
      if (val === null) return 'null';
      if (typeof val === 'boolean' || typeof val === 'number') return String(val);
      if (typeof val === 'string') {
        return val.includes('\n') || val.includes(':') || val.includes('#') ? JSON.stringify(val) : val;
      }
      if (Array.isArray(val)) {
        if (val.length === 0) return '[]';
        return val
          .map((item) => `${sp}- ${typeof item === 'object' && item !== null ? '\n' + toYaml(item, indent + 2) : toYaml(item, 0)}`)
          .join('\n');
      }
      if (typeof val === 'object') {
        const keys = Object.keys(val);
        if (keys.length === 0) return '{}';
        return keys
          .map((k) => {
            const v = val[k];
            if (typeof v === 'object' && v !== null) {
              return `${sp}${k}:\n${toYaml(v, indent + 2)}`;
            }
            return `${sp}${k}: ${toYaml(v, 0)}`;
          })
          .join('\n');
      }
      return String(val);
    };
    return toYaml(obj);
  } catch {
    return jsonText;
  }
}

export function convertYamlToJson(yamlText: string): string {
  const lines = yamlText.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith('#'));
  const root: Record<string, any> = {};
  for (const line of lines) {
    const colonIdx = line.indexOf(':');
    if (colonIdx !== -1) {
      const key = line.slice(0, colonIdx).trim();
      let val: any = line.slice(colonIdx + 1).trim();
      if (!isNaN(Number(val)) && val !== '') val = Number(val);
      else if (val.toLowerCase() === 'true') val = true;
      else if (val.toLowerCase() === 'false') val = false;
      else if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
      else if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
      root[key] = val;
    }
  }
  return JSON.stringify(root, null, 2);
}

/**
 * Main dispatcher for document and data conversions
 */
export async function convertDocument(
  file: File,
  targetFormat: string,
  options: ConversionOptionSettings,
  onProgress?: (percent: number, stage: string) => void
): Promise<DocumentConversionResult> {
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;

  // Optional serverless fallback check
  if (options.serverlessFallback) {
    onProgress?.(30, 'Invoking ZeroCloudify serverless layout engine...');
    try {
      const response = await fetch('/api/convert-document', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          targetFormat,
          content: await file.text().catch(() => ''),
        }),
      });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('application/json')) {
        const json = await response.json();
        if (json?.success) {
          const blob = new Blob([json.convertedData || 'Converted content'], { type: 'text/plain' });
          onProgress?.(100, 'Serverless fallback completed');
          return { blob, size: blob.size, textSnippet: json.convertedData };
        }
      }
    } catch (e) {
      console.warn('Serverless fallback route not reachable, proceeding with local client parser', e);
    }
  }

  onProgress?.(20, 'Reading file contents locally...');

  // 1. PDF conversions
  if (ext === 'pdf') {
    if (targetFormat === 'docx') {
      onProgress?.(50, 'Extracting text streams from PDF...');
      const text = await extractTextFromPdf(file);
      onProgress?.(80, 'Assembling Word OpenXML .docx container...');
      const docxBlob = await createDocxFromText(baseName, text);
      onProgress?.(100, 'DOCX conversion finished');
      return { blob: docxBlob, size: docxBlob.size, textSnippet: text.slice(0, 300) };
    }
    if (targetFormat === 'txt') {
      onProgress?.(60, 'Extracting raw plain text...');
      const text = await extractTextFromPdf(file);
      const blob = new Blob([text], { type: 'text/plain' });
      onProgress?.(100, 'Text extraction complete');
      return { blob, size: blob.size, textSnippet: text.slice(0, 300) };
    }
    if (targetFormat === 'html') {
      onProgress?.(50, 'Extracting text streams from PDF...');
      const text = await extractTextFromPdf(file);
      const html = convertMarkdownToHtml(text, baseName);
      const blob = new Blob([html], { type: 'text/html' });
      onProgress?.(100, 'HTML generated');
      return { blob, size: blob.size, textSnippet: text.slice(0, 300) };
    }
    if (targetFormat === 'png' || targetFormat === 'jpg' || targetFormat === 'jpeg') {
      onProgress?.(50, 'Extracting document layout from PDF...');
      const text = await extractTextFromPdf(file);
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1600;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 36px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.fillText(baseName, 80, 100);

      ctx.fillStyle = '#64748b';
      ctx.font = '20px monospace';
      ctx.fillText('Converted from PDF with ZeroCloudify 100% Client-Side Engine', 80, 140);

      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(80, 160);
      ctx.lineTo(1120, 160);
      ctx.stroke();

      ctx.fillStyle = '#1e293b';
      ctx.font = '22px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      const lines = text.split('\n');
      let y = 210;
      for (const line of lines) {
        if (y > 1520) break;
        if (!line.trim()) {
          y += 20;
          continue;
        }
        const words = line.split(' ');
        let currentLine = '';
        for (const w of words) {
          const test = currentLine ? `${currentLine} ${w}` : w;
          if (ctx.measureText(test).width > 1040) {
            ctx.fillText(currentLine, 80, y);
            y += 34;
            if (y > 1520) break;
            currentLine = w;
          } else {
            currentLine = test;
          }
        }
        if (currentLine && y <= 1520) {
          ctx.fillText(currentLine, 80, y);
          y += 34;
        }
      }

      const mime = targetFormat.startsWith('jp') ? 'image/jpeg' : 'image/png';
      const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), mime, 0.92));
      onProgress?.(100, `${targetFormat.toUpperCase()} generated`);
      return { blob, size: blob.size, textSnippet: text.slice(0, 300) };
    }
  }

  // 2. DOCX conversions
  if (ext === 'docx') {
    onProgress?.(40, 'Parsing DOCX OpenXML archive...');
    const text = await extractTextFromDocx(file);

    if (targetFormat === 'pdf') {
      onProgress?.(70, 'Compiling formatted PDF layout...');
      const pdfBlob = await createPdfFromText(baseName, text);
      onProgress?.(100, 'PDF generated');
      return { blob: pdfBlob, size: pdfBlob.size, textSnippet: text.slice(0, 300) };
    }
    if (targetFormat === 'txt') {
      const blob = new Blob([text], { type: 'text/plain' });
      onProgress?.(100, 'Extracted text');
      return { blob, size: blob.size, textSnippet: text.slice(0, 300) };
    }
    if (targetFormat === 'md') {
      const md = `# ${baseName}\n\n` + text;
      const blob = new Blob([md], { type: 'text/markdown' });
      onProgress?.(100, 'Markdown generated');
      return { blob, size: blob.size, textSnippet: md.slice(0, 300) };
    }
    if (targetFormat === 'html') {
      const html = convertMarkdownToHtml(text, baseName);
      const blob = new Blob([html], { type: 'text/html' });
      onProgress?.(100, 'HTML generated');
      return { blob, size: blob.size };
    }
  }

  // 3. TXT / Markdown / HTML conversions
  if (ext === 'txt' || ext === 'md' || ext === 'html') {
    const rawText = await file.text();

    if (targetFormat === 'pdf') {
      onProgress?.(60, 'Rendering document to PDF...');
      const pdfBlob = await createPdfFromText(baseName, rawText);
      onProgress?.(100, 'PDF generated');
      return { blob: pdfBlob, size: pdfBlob.size };
    }
    if (targetFormat === 'docx') {
      onProgress?.(60, 'Building Word OpenXML .docx...');
      const docxBlob = await createDocxFromText(baseName, rawText);
      onProgress?.(100, 'DOCX generated');
      return { blob: docxBlob, size: docxBlob.size };
    }
    if (targetFormat === 'html') {
      const html = ext === 'html' ? rawText : convertMarkdownToHtml(rawText, baseName);
      const blob = new Blob([html], { type: 'text/html' });
      onProgress?.(100, 'HTML ready');
      return { blob, size: blob.size };
    }
    if (targetFormat === 'md') {
      const md =
        ext === 'html'
          ? rawText
              .replace(/<h1[^>]*>(.*?)<\/h1>/gi, '# $1\n\n')
              .replace(/<h2[^>]*>(.*?)<\/h2>/gi, '## $1\n\n')
              .replace(/<h3[^>]*>(.*?)<\/h3>/gi, '### $1\n\n')
              .replace(/<p[^>]*>(.*?)<\/p>/gi, '$1\n\n')
              .replace(/<br\s*\/?>/gi, '\n')
              .replace(/<strong[^>]*>(.*?)<\/strong>/gi, '**$1**')
              .replace(/<b[^>]*>(.*?)<\/b>/gi, '**$1**')
              .replace(/<em[^>]*>(.*?)<\/em>/gi, '*$1*')
              .replace(/<code[^>]*>(.*?)<\/code>/gi, '`$1`')
              .replace(/<[^>]+>/g, '')
              .trim()
          : rawText;
      const blob = new Blob([md], { type: 'text/markdown' });
      onProgress?.(100, 'Markdown ready');
      return { blob, size: blob.size, textSnippet: md.slice(0, 300) };
    }
    if (targetFormat === 'txt') {
      const clean = ext === 'html' ? rawText.replace(/<[^>]+>/g, '').trim() : rawText;
      const blob = new Blob([clean], { type: 'text/plain' });
      return { blob, size: blob.size };
    }
  }

  // 4. Data formats: CSV, JSON, YAML
  if (ext === 'csv') {
    const csvContent = await file.text();
    if (targetFormat === 'json') {
      onProgress?.(50, 'Parsing CSV columns & rows...');
      const jsonStr = convertCsvToJson(csvContent);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      onProgress?.(100, 'JSON parsed');
      return { blob, size: blob.size, textSnippet: jsonStr.slice(0, 300) };
    }
    if (targetFormat === 'html') {
      onProgress?.(50, 'Compiling CSV into HTML Table...');
      const rows = csvContent.split(/\r?\n/).filter((r) => r.trim());
      const delimiter = (rows[0]?.match(/;/g) || []).length > (rows[0]?.match(/,/g) || []).length ? ';' : ',';
      const tableRows = rows
        .map((r, i) => {
          const cells = r.split(delimiter).map((c) => c.trim().replace(/^["']|["']$/g, ''));
          const tag = i === 0 ? 'th' : 'td';
          return `<tr>${cells.map((c) => `<${tag} style="border: 1px solid #e2e8f0; padding: 8px 12px; text-align: left;">${c}</${tag}>`).join('')}</tr>`;
        })
        .join('\n');
      const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${baseName}</title><style>body{font-family:sans-serif;margin:40px;color:#1e293b;}table{border-collapse:collapse;width:100%;}th{background:#f1f5f9;font-weight:600;}</style></head><body><h1>${baseName}</h1><table>${tableRows}</table></body></html>`;
      const blob = new Blob([html], { type: 'text/html' });
      onProgress?.(100, 'HTML table ready');
      return { blob, size: blob.size };
    }
    if (targetFormat === 'txt') {
      const blob = new Blob([csvContent], { type: 'text/plain' });
      return { blob, size: blob.size };
    }
  }

  if (ext === 'json') {
    const jsonContent = await file.text();
    if (targetFormat === 'csv') {
      onProgress?.(50, 'Flattening JSON keys...');
      const csvStr = convertJsonToCsv(jsonContent);
      const blob = new Blob([csvStr], { type: 'text/csv' });
      onProgress?.(100, 'CSV generated');
      return { blob, size: blob.size, textSnippet: csvStr.slice(0, 300) };
    }
    if (targetFormat === 'yaml') {
      onProgress?.(50, 'Formatting YAML structure...');
      const yamlStr = convertJsonToYaml(jsonContent);
      const blob = new Blob([yamlStr], { type: 'text/yaml' });
      onProgress?.(100, 'YAML generated');
      return { blob, size: blob.size, textSnippet: yamlStr.slice(0, 300) };
    }
    if (targetFormat === 'txt') {
      const blob = new Blob([jsonContent], { type: 'text/plain' });
      return { blob, size: blob.size };
    }
  }

  if (ext === 'yaml') {
    const yamlContent = await file.text();
    if (targetFormat === 'json') {
      onProgress?.(50, 'Parsing YAML to JSON...');
      const jsonStr = convertYamlToJson(yamlContent);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      onProgress?.(100, 'JSON generated');
      return { blob, size: blob.size, textSnippet: jsonStr.slice(0, 300) };
    }
    if (targetFormat === 'txt') {
      const blob = new Blob([yamlContent], { type: 'text/plain' });
      return { blob, size: blob.size };
    }
  }

  // Fallback: raw text wrap
  const content = await file.text();
  const blob = new Blob([content], { type: 'text/plain' });
  return { blob, size: blob.size };
}
