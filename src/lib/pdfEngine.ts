import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import pdfjsWorkerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl;

export interface RenderedPageMeta {
  pageNumber: number;
  width: number;
  height: number;
}

export async function loadPdfDocument(pdfBytes: Uint8Array): Promise<pdfjsLib.PDFDocumentProxy> {
  const copy = new Uint8Array(pdfBytes.byteLength);
  copy.set(pdfBytes);
  const task = pdfjsLib.getDocument({ data: copy });
  return task.promise;
}

export async function renderPdfPageToCanvas(
  pdfDoc: pdfjsLib.PDFDocumentProxy,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  targetWidth: number,
  devicePixelRatio = window.devicePixelRatio || 1,
): Promise<RenderedPageMeta> {
  const page = await pdfDoc.getPage(pageNumber);
  const baseViewport = page.getViewport({ scale: 1 });
  const cssScale = targetWidth / baseViewport.width;
  const cssViewport = page.getViewport({ scale: cssScale });
  const renderViewport = page.getViewport({ scale: cssScale * devicePixelRatio });

  canvas.width = Math.max(1, Math.floor(renderViewport.width));
  canvas.height = Math.max(1, Math.floor(renderViewport.height));
  canvas.style.width = `${Math.round(cssViewport.width)}px`;
  canvas.style.height = `${Math.round(cssViewport.height)}px`;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Unable to acquire Canvas 2D context for PDF rendering.');
  }

  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  await page.render({
    canvas,
    canvasContext: ctx,
    viewport: renderViewport,
  }).promise;

  return {
    pageNumber,
    width: Math.round(cssViewport.width),
    height: Math.round(cssViewport.height),
  };
}
