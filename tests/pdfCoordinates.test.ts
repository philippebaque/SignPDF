import { describe, expect, it } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { mapVisualRectToPdfBox } from '../src/lib/pdfCoordinates';
import { exportSignedPdf } from '../src/lib/pdfExport';

// Minimal valid 1x1 transparent PNG
const TINY_PNG = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82, 0, 0, 0, 1, 0,
  0, 0, 1, 8, 6, 0, 0, 0, 31, 21, 196, 137, 0, 0, 0, 13, 73, 68, 65, 84, 120,
  156, 99, 96, 0, 2, 0, 0, 5, 0, 1, 13, 10, 45, 180, 0, 0, 0, 0, 73, 69, 78,
  68, 174, 66, 96, 130,
]);

describe('pdfCoordinates', () => {
  it('maps top-left visual rectangle to bottom-left PDF coordinates at 0 deg', () => {
    const res = mapVisualRectToPdfBox(
      { xPct: 0.1, yPct: 0.2, widthPct: 0.3, heightPct: 0.1 },
      { cropBox: { x: 0, y: 0, width: 600, height: 800 }, rotation: 0 },
    );

    expect(res.x).toBeCloseTo(60);
    expect(res.y).toBeCloseTo(560); // 800 * (1 - 0.2 - 0.1)
    expect(res.width).toBeCloseTo(180);
    expect(res.height).toBeCloseTo(80);
    expect(res.rotateDegrees).toBe(0);
  });

  it('respects non-zero CropBox origin', () => {
    const res = mapVisualRectToPdfBox(
      { xPct: 0.5, yPct: 0.5, widthPct: 0.2, heightPct: 0.1 },
      { cropBox: { x: 20, y: 40, width: 500, height: 700 }, rotation: 0 },
    );

    expect(res.x).toBeCloseTo(270);
    expect(res.y).toBeCloseTo(320); // 40 + 700 * 0.4
    expect(res.width).toBeCloseTo(100);
    expect(res.height).toBeCloseTo(70);
  });

  it('maps visual coordinates correctly for 90, 180, and 270 deg rotations', () => {
    const r90 = mapVisualRectToPdfBox(
      { xPct: 0, yPct: 0, widthPct: 0.25, heightPct: 0.1 },
      { cropBox: { x: 0, y: 0, width: 600, height: 800 }, rotation: 90 },
    );
    expect(r90.rotateDegrees).toBe(90);
    expect(r90.x).toBeCloseTo(60);
    expect(r90.y).toBeCloseTo(0);
    expect(r90.width).toBeCloseTo(200);
    expect(r90.height).toBeCloseTo(60);

    const r180 = mapVisualRectToPdfBox(
      { xPct: 0.1, yPct: 0.2, widthPct: 0.2, heightPct: 0.1 },
      { cropBox: { x: 0, y: 0, width: 600, height: 800 }, rotation: 180 },
    );
    expect(r180.rotateDegrees).toBe(180);
    expect(r180.x).toBeCloseTo(540);
    expect(r180.y).toBeCloseTo(240);

    const r270 = mapVisualRectToPdfBox(
      { xPct: 0, yPct: 0, widthPct: 0.25, heightPct: 0.1 },
      { cropBox: { x: 0, y: 0, width: 600, height: 800 }, rotation: 270 },
    );
    expect(r270.rotateDegrees).toBe(270);
    expect(r270.x).toBeCloseTo(540);
    expect(r270.y).toBeCloseTo(800);
  });
});

describe('exportSignedPdf', () => {
  it('embeds signature PNG onto the target PDF page and preserves page count', async () => {
    const sourceDoc = await PDFDocument.create();
    sourceDoc.addPage([595, 842]);
    sourceDoc.addPage([595, 842]);
    const sourceBytes = await sourceDoc.save();

    const signedBytes = await exportSignedPdf(sourceBytes, [
      {
        id: 'p1',
        pageNumber: 2,
        xPct: 0.6,
        yPct: 0.75,
        widthPct: 0.25,
        heightPct: 0.1,
        pngBytes: TINY_PNG,
        previewUrl: '',
        label: 'sig.png',
      },
    ]);

    const loaded = await PDFDocument.load(signedBytes);
    expect(loaded.getPageCount()).toBe(2);
    expect(signedBytes.byteLength).toBeGreaterThan(sourceBytes.byteLength);
  });
});
