import { PDFDocument, degrees } from 'pdf-lib';
import { mapVisualRectToPdfBox, type VisualPlacement } from './pdfCoordinates';

export interface PlacedSignature extends VisualPlacement {
  id: string;
  pageNumber: number; // 1-based
  pngBytes: Uint8Array;
  previewUrl: string;
  label: string;
}

export async function exportSignedPdf(
  originalPdfBytes: Uint8Array,
  placements: PlacedSignature[],
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(originalPdfBytes, {
    ignoreEncryption: false,
  });
  const pages = pdfDoc.getPages();

  const embeddedCache = new Map<Uint8Array, Awaited<ReturnType<typeof pdfDoc.embedPng>>>();

  for (const item of placements) {
    const page = pages[item.pageNumber - 1];
    if (!page) continue;

    let embedded = embeddedCache.get(item.pngBytes);
    if (!embedded) {
      embedded = await pdfDoc.embedPng(item.pngBytes);
      embeddedCache.set(item.pngBytes, embedded);
    }

    const cropBox = page.getCropBox();
    const rotation = page.getRotation().angle;
    const rect = mapVisualRectToPdfBox(item, {
      cropBox: {
        x: cropBox.x,
        y: cropBox.y,
        width: cropBox.width,
        height: cropBox.height,
      },
      rotation,
    });

    page.drawImage(embedded, {
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      rotate: rect.rotateDegrees ? degrees(rect.rotateDegrees) : undefined,
    });
  }

  return pdfDoc.save();
}
