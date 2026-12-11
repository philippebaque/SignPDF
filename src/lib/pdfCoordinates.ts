export interface VisualPlacement {
  /** Left edge in 0..1 relative to the rendered visual page width */
  xPct: number;
  /** Top edge in 0..1 relative to the rendered visual page height */
  yPct: number;
  /** Width in 0..1 relative to the rendered visual page width */
  widthPct: number;
  /** Height in 0..1 relative to the rendered visual page height */
  heightPct: number;
}

export interface PdfBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PdfPageGeometry {
  cropBox: PdfBox;
  /** Page rotation in degrees (0, 90, 180, 270) */
  rotation: number;
}

export interface PdfDrawImageRect {
  x: number;
  y: number;
  width: number;
  height: number;
  rotateDegrees: number;
}

/**
 * Converts a normalized visual top-left rectangle (matching what pdf.js renders)
 * into pdf-lib drawImage coordinates in the page's unrotated PDF coordinate system
 * (origin at bottom-left, honoring CropBox and page rotation 0/90/180/270).
 */
export function mapVisualRectToPdfBox(
  visual: VisualPlacement,
  page: PdfPageGeometry,
): PdfDrawImageRect {
  const rot = ((page.rotation % 360) + 360) % 360;
  const { x: boxX, y: boxY, width: boxW, height: boxH } = page.cropBox;

  if (rot === 90) {
    // Viewer rotates page 90 deg CW: visual top-left (0,0) is PDF (boxX, boxY).
    const drawWidth = visual.widthPct * boxH;
    const drawHeight = visual.heightPct * boxW;
    const x = boxX + (visual.yPct + visual.heightPct) * boxW;
    const y = boxY + visual.xPct * boxH;
    return {
      x,
      y,
      width: drawWidth,
      height: drawHeight,
      rotateDegrees: 90,
    };
  }

  if (rot === 180) {
    const drawWidth = visual.widthPct * boxW;
    const drawHeight = visual.heightPct * boxH;
    const x = boxX + (1 - visual.xPct) * boxW;
    const y = boxY + (visual.yPct + visual.heightPct) * boxH;
    return {
      x,
      y,
      width: drawWidth,
      height: drawHeight,
      rotateDegrees: 180,
    };
  }

  if (rot === 270) {
    // Viewer rotates page 270 deg CW (90 deg CCW): visual top-left (0,0) is PDF (boxX + boxW, boxY + boxH).
    const drawWidth = visual.widthPct * boxH;
    const drawHeight = visual.heightPct * boxW;
    const x = boxX + (1 - visual.yPct - visual.heightPct) * boxW;
    const y = boxY + (1 - visual.xPct) * boxH;
    return {
      x,
      y,
      width: drawWidth,
      height: drawHeight,
      rotateDegrees: 270,
    };
  }

  // Standard 0 degrees rotation
  const drawWidth = visual.widthPct * boxW;
  const drawHeight = visual.heightPct * boxH;
  const x = boxX + visual.xPct * boxW;
  const y = boxY + (1 - visual.yPct - visual.heightPct) * boxH;

  return {
    x,
    y,
    width: drawWidth,
    height: drawHeight,
    rotateDegrees: 0,
  };
}
