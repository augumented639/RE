import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { getSafeFilename } from './resumeLogic';

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

/**
 * Exports a rendered `.resume-paper` DOM node to a multi-page A4 PDF
 * preserving crisp scaling, page breaks, and clickable email/phone/web links.
 */
export async function exportResumeToPdf(
  element: HTMLElement,
  fileNameBase: string,
): Promise<void> {
  // Wait for fonts so canvas captures exact typography
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  // Clone element off-screen at exact A4 width (794px) without preview zoom transform
  const wrapper = document.createElement('div');
  wrapper.style.position = 'fixed';
  wrapper.style.left = '-10000px';
  wrapper.style.top = '0';
  wrapper.style.width = '794px';
  wrapper.style.background = '#ffffff';
  wrapper.style.zIndex = '-1';

  const clone = element.cloneNode(true) as HTMLElement;
  clone.style.transform = 'none';
  clone.style.width = '794px';
  clone.style.boxShadow = 'none';
  clone.style.border = 'none';
  clone.style.margin = '0';

  // Hide any visual-only page-break guide lines inside clone
  clone.querySelectorAll('.print-page-break-guide').forEach((node) => {
    (node as HTMLElement).style.display = 'none';
  });

  wrapper.appendChild(clone);
  document.body.appendChild(wrapper);

  try {
    const cloneRect = clone.getBoundingClientRect();
    const linkTargets = Array.from(clone.querySelectorAll('a[href]')).map((anchor) => {
      const rect = anchor.getBoundingClientRect();
      return {
        href: anchor.getAttribute('href') || '',
        left: rect.left - cloneRect.left,
        top: rect.top - cloneRect.top,
        width: rect.width,
        height: rect.height,
      };
    });

    const scale = 2;
    const canvas = await html2canvas(clone, {
      scale,
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      width: 794,
      windowWidth: 794,
      logging: false,
    });

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pxPerMm = canvas.width / A4_WIDTH_MM;
    const pageHeightPx = Math.floor(A4_HEIGHT_MM * pxPerMm);
    const totalHeightPx = canvas.height;
    const pageCount = Math.max(1, Math.ceil((totalHeightPx - 4) / pageHeightPx));

    for (let pageIndex = 0; pageIndex < pageCount; pageIndex++) {
      if (pageIndex > 0) {
        pdf.addPage('a4', 'portrait');
      }

      const sliceTopPx = pageIndex * pageHeightPx;
      const sliceHeightPx = Math.min(pageHeightPx, totalHeightPx - sliceTopPx);

      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = pageHeightPx;
      const ctx = pageCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
        ctx.drawImage(
          canvas,
          0,
          sliceTopPx,
          canvas.width,
          sliceHeightPx,
          0,
          0,
          canvas.width,
          sliceHeightPx,
        );
      }

      const imgData = pageCanvas.toDataURL('image/jpeg', 0.94);
      pdf.addImage(imgData, 'JPEG', 0, 0, A4_WIDTH_MM, A4_HEIGHT_MM, undefined, 'FAST');

      // Add clickable PDF link annotations aligned to exact DOM coordinates
      const domToMm = A4_WIDTH_MM / 794;
      const pageStartDomY = sliceTopPx / scale;
      const pageEndDomY = (sliceTopPx + sliceHeightPx) / scale;

      for (const link of linkTargets) {
        if (!link.href || link.width <= 0 || link.height <= 0) continue;
        if (link.top >= pageStartDomY - 2 && link.top < pageEndDomY) {
          const xMm = link.left * domToMm;
          const yMm = (link.top - pageStartDomY) * domToMm;
          const wMm = link.width * domToMm;
          const hMm = link.height * domToMm;
          pdf.link(xMm, yMm, wMm, hMm, { url: link.href });
        }
      }
    }

    pdf.save(getSafeFilename(fileNameBase, 'pdf'));
  } finally {
    document.body.removeChild(wrapper);
  }
}

/**
 * Extracts plain text from a user-uploaded PDF file entirely in the browser.
 */
export async function extractTextFromPdfFile(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  // Use bundled worker via CDN or fallback gracefully if offline
  try {
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
  } catch {
    // Allow fallback
  }

  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: buffer, useSystemFonts: true });
  const pdfDoc = await loadingTask.promise;

  const pages: string[] = [];
  for (let i = 1; i <= pdfDoc.numPages; i++) {
    const page = await pdfDoc.getPage(i);
    const content = await page.getTextContent();
    const lines: string[] = [];
    let currentLine = '';
    let lastY: number | null = null;

    for (const item of content.items) {
      if ('str' in item) {
        const y = Array.isArray(item.transform) ? Math.round(item.transform[5]) : null;
        if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
          if (currentLine.trim()) lines.push(currentLine.trim());
          currentLine = item.str;
        } else {
          currentLine += (currentLine ? ' ' : '') + item.str;
        }
        lastY = y;
      }
    }
    if (currentLine.trim()) lines.push(currentLine.trim());
    pages.push(lines.join('\n'));
  }

  return pages.join('\n\n');
}
