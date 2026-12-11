export type InkMode = 'original' | 'darken' | 'black' | 'navy';

export interface CutoutOptions {
  enabled: boolean;
  /** Sensitivity 0..100 for removing white/gray paper background */
  threshold: number;
  /** Edge feathering 0..40 for smooth anti-aliased edges */
  softness: number;
  /** Ink appearance adjustment */
  inkMode: InkMode;
  /** Crop transparent margins around the signature */
  trim: boolean;
}

export interface RgbaBuffer {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export const DEFAULT_CUTOUT_OPTIONS: CutoutOptions = {
  enabled: true,
  threshold: 38,
  softness: 16,
  inkMode: 'original',
  trim: true,
};

function median(values: number[]): number {
  if (values.length === 0) return 255;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
    : sorted[mid];
}

/**
 * Estimates the background RGB color by sampling opaque pixels around the image perimeter.
 * Falls back to pure white (255, 255, 255) if the border is already transparent.
 */
export function estimateBackgroundColor(
  data: Uint8ClampedArray,
  width: number,
  height: number,
): { r: number; g: number; b: number; borderMostlyTransparent: boolean } {
  const rs: number[] = [];
  const gs: number[] = [];
  const bs: number[] = [];
  let borderSamples = 0;
  let transparentBorderSamples = 0;

  const samplePixel = (x: number, y: number) => {
    const idx = (y * width + x) * 4;
    borderSamples++;
    const a = data[idx + 3];
    if (a < 128) {
      transparentBorderSamples++;
      return;
    }
    rs.push(data[idx]);
    gs.push(data[idx + 1]);
    bs.push(data[idx + 2]);
  };

  const stepX = Math.max(1, Math.floor(width / 40));
  const stepY = Math.max(1, Math.floor(height / 40));

  for (let x = 0; x < width; x += stepX) {
    samplePixel(x, 0);
    if (height > 1) samplePixel(x, height - 1);
  }
  for (let y = 1; y < height - 1; y += stepY) {
    samplePixel(0, y);
    if (width > 1) samplePixel(width - 1, y);
  }

  const borderMostlyTransparent =
    borderSamples > 0 && transparentBorderSamples / borderSamples > 0.7;

  if (rs.length === 0) {
    return { r: 255, g: 255, b: 255, borderMostlyTransparent };
  }

  return {
    r: median(rs),
    g: median(gs),
    b: median(bs),
    borderMostlyTransparent,
  };
}

/**
 * Trims transparent outer margins while keeping a small padding.
 */
export function trimTransparentBounds(
  buffer: RgbaBuffer,
  padding = 6,
  alphaThreshold = 8,
): RgbaBuffer {
  const { width, height, data } = buffer;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const alpha = data[(y * width + x) * 4 + 3];
      if (alpha > alphaThreshold) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }

  if (maxX < minX || maxY < minY) {
    return buffer;
  }

  const cropX = Math.max(0, minX - padding);
  const cropY = Math.max(0, minY - padding);
  const cropMaxX = Math.min(width - 1, maxX + padding);
  const cropMaxY = Math.min(height - 1, maxY + padding);
  const cropW = cropMaxX - cropX + 1;
  const cropH = cropMaxY - cropY + 1;

  if (cropW === width && cropH === height) {
    return buffer;
  }

  const cropped = new Uint8ClampedArray(cropW * cropH * 4);
  for (let y = 0; y < cropH; y++) {
    const srcOffset = ((cropY + y) * width + cropX) * 4;
    const dstOffset = y * cropW * 4;
    cropped.set(data.subarray(srcOffset, srcOffset + cropW * 4), dstOffset);
  }

  return { width: cropW, height: cropH, data: cropped };
}

function clampByte(n: number): number {
  return Math.max(0, Math.min(255, Math.round(n)));
}

function applyInkStyle(
  r: number,
  g: number,
  b: number,
  inkMode: InkMode,
): [number, number, number] {
  if (inkMode === 'original') {
    return [r, g, b];
  }
  if (inkMode === 'darken') {
    const factor = 0.65;
    return [clampByte(r * factor), clampByte(g * factor), clampByte(b * factor)];
  }
  if (inkMode === 'black') {
    return [12, 16, 24];
  }
  // navy ink
  return [18, 48, 128];
}

/**
 * Removes white/gray paper background from an RGBA buffer and optionally trims margins.
 */
export function processSignatureRgba(
  input: RgbaBuffer,
  options: CutoutOptions,
): RgbaBuffer {
  const { width, height, data } = input;
  const out = new Uint8ClampedArray(data);

  if (options.enabled) {
    const bg = estimateBackgroundColor(data, width, height);
    const cutoff = Math.max(2, options.threshold * 1.45);
    const feather = Math.max(1, options.softness * 1.5);
    const bgLum = 0.299 * bg.r + 0.587 * bg.g + 0.114 * bg.b;

    for (let i = 0; i < out.length; i += 4) {
      const origA = out[i + 3];
      if (origA === 0) continue;

      const r = out[i];
      const g = out[i + 1];
      const b = out[i + 2];

      const dr = r - bg.r;
      const dg = g - bg.g;
      const db = b - bg.b;
      // Normalized Euclidean color distance (0..255)
      const dist = Math.sqrt((dr * dr + dg * dg + db * db) / 3);

      // Neutral gray / brighter-than-background check to catch uneven paper shadows
      const maxC = Math.max(r, g, b);
      const minC = Math.min(r, g, b);
      const saturation = maxC - minC;
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const isPaperShadow =
        !bg.borderMostlyTransparent &&
        lum >= bgLum - cutoff * 0.75 &&
        saturation < Math.max(14, cutoff * 0.45);

      const effectiveDist = isPaperShadow ? Math.min(dist, Math.abs(bgLum - lum)) : dist;

      let alphaFactor: number;
      if (effectiveDist <= cutoff) {
        alphaFactor = 0;
      } else if (effectiveDist >= cutoff + feather) {
        alphaFactor = 1;
      } else {
        const t = (effectiveDist - cutoff) / feather;
        alphaFactor = t * t * (3 - 2 * t);
      }

      const nextA = clampByte(origA * alphaFactor);
      if (nextA === 0) {
        out[i] = 0;
        out[i + 1] = 0;
        out[i + 2] = 0;
        out[i + 3] = 0;
        continue;
      }

      // Decontaminate background tint from semi-transparent edge pixels
      let cleanR = r;
      let cleanG = g;
      let cleanB = b;
      if (!bg.borderMostlyTransparent && alphaFactor < 0.99 && alphaFactor > 0.08) {
        cleanR = clampByte((r - bg.r * (1 - alphaFactor)) / alphaFactor);
        cleanG = clampByte((g - bg.g * (1 - alphaFactor)) / alphaFactor);
        cleanB = clampByte((b - bg.b * (1 - alphaFactor)) / alphaFactor);
      }

      const [styledR, styledG, styledB] = applyInkStyle(
        cleanR,
        cleanG,
        cleanB,
        options.inkMode,
      );
      out[i] = styledR;
      out[i + 1] = styledG;
      out[i + 2] = styledB;
      out[i + 3] = nextA;
    }
  } else if (options.inkMode !== 'original') {
    for (let i = 0; i < out.length; i += 4) {
      if (out[i + 3] === 0) continue;
      const [styledR, styledG, styledB] = applyInkStyle(
        out[i],
        out[i + 1],
        out[i + 2],
        options.inkMode,
      );
      out[i] = styledR;
      out[i + 1] = styledG;
      out[i + 2] = styledB;
    }
  }

  const processed: RgbaBuffer = { width, height, data: out };
  return options.trim ? trimTransparentBounds(processed) : processed;
}

/**
 * Browser Canvas helper: decodes image bytes (PNG/JPG/WEBP/SVG/etc.), applies cutout options,
 * and returns a transparent PNG Uint8Array + data URL + pixel dimensions.
 */
export async function renderCutoutSignaturePng(
  imageBytes: Uint8Array,
  mimeType: string,
  options: CutoutOptions,
): Promise<{
  pngBytes: Uint8Array;
  dataUrl: string;
  width: number;
  height: number;
}> {
  const safeBytes = new Uint8Array(imageBytes.byteLength);
  safeBytes.set(imageBytes);
  const blob = new Blob([safeBytes], { type: mimeType || 'image/png' });
  const objectUrl = URL.createObjectURL(blob);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Failed to decode signature image.'));
      el.src = objectUrl;
    });

    const maxDim = 1800;
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const width = Math.max(1, Math.round((img.naturalWidth || 300) * scale));
    const height = Math.max(1, Math.round((img.naturalHeight || 150) * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');
    ctx.drawImage(img, 0, 0, width, height);

    const imgData = ctx.getImageData(0, 0, width, height);
    const result = processSignatureRgba(
      { width, height, data: imgData.data },
      options,
    );

    const outCanvas = document.createElement('canvas');
    outCanvas.width = result.width;
    outCanvas.height = result.height;
    const outCtx = outCanvas.getContext('2d');
    if (!outCtx) throw new Error('Output Canvas 2D context unavailable.');

    const outImageData = outCtx.createImageData(result.width, result.height);
    outImageData.data.set(result.data);
    outCtx.putImageData(outImageData, 0, 0);

    const pngBlob = await new Promise<Blob>((resolve, reject) => {
      outCanvas.toBlob((b) => {
        if (b) resolve(b);
        else reject(new Error('Failed to encode signature PNG.'));
      }, 'image/png');
    });

    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
    const dataUrl = outCanvas.toDataURL('image/png');
    return {
      pngBytes,
      dataUrl,
      width: result.width,
      height: result.height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
