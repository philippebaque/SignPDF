import { describe, expect, it } from 'vitest';
import {
  estimateBackgroundColor,
  processSignatureRgba,
  type CutoutOptions,
} from '../src/lib/imageCutout';

function makeSolidBuffer(
  width: number,
  height: number,
  bg: [number, number, number, number],
): Uint8ClampedArray {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = bg[0];
    data[i + 1] = bg[1];
    data[i + 2] = bg[2];
    data[i + 3] = bg[3];
  }
  return data;
}

function setPixel(
  data: Uint8ClampedArray,
  width: number,
  x: number,
  y: number,
  rgba: [number, number, number, number],
) {
  const idx = (y * width + x) * 4;
  data[idx] = rgba[0];
  data[idx + 1] = rgba[1];
  data[idx + 2] = rgba[2];
  data[idx + 3] = rgba[3];
}

describe('imageCutout', () => {
  it('estimates light gray paper background from borders', () => {
    const data = makeSolidBuffer(10, 10, [230, 232, 235, 255]);
    setPixel(data, 10, 5, 5, [20, 30, 120, 255]);

    const bg = estimateBackgroundColor(data, 10, 10);
    expect(bg.r).toBe(230);
    expect(bg.g).toBe(232);
    expect(bg.b).toBe(235);
    expect(bg.borderMostlyTransparent).toBe(false);
  });

  it('removes white/gray paper background while preserving dark ink and trimming margins', () => {
    const width = 20;
    const height = 20;
    const data = makeSolidBuffer(width, height, [238, 238, 240, 255]);

    // Draw a blue ink stroke inside (x=7..11, y=8..10)
    for (let y = 8; y <= 10; y++) {
      for (let x = 7; x <= 11; x++) {
        setPixel(data, width, x, y, [15, 45, 130, 255]);
      }
    }

    const opts: CutoutOptions = {
      enabled: true,
      threshold: 38,
      softness: 14,
      inkMode: 'original',
      trim: true,
    };

    const result = processSignatureRgba({ width, height, data }, opts);

    // Should be trimmed tightly around x=7..11, y=8..10 with padding=6 (clamped)
    expect(result.width).toBeLessThan(width);
    expect(result.height).toBeLessThan(height);

    // Corner of trimmed output should be transparent
    expect(result.data[3]).toBe(0);

    // Center pixel of signature should remain opaque blue ink
    const centerIdx = (Math.floor(result.height / 2) * result.width + Math.floor(result.width / 2)) * 4;
    expect(result.data[centerIdx + 3]).toBeGreaterThan(240);
    expect(result.data[centerIdx + 2]).toBeGreaterThan(result.data[centerIdx]);
  });

  it('recolors ink to pure black when inkMode is black', () => {
    const width = 12;
    const height = 12;
    const data = makeSolidBuffer(width, height, [255, 255, 255, 255]);
    setPixel(data, width, 6, 6, [20, 60, 180, 255]);

    const result = processSignatureRgba(
      { width, height, data },
      {
        enabled: true,
        threshold: 35,
        softness: 10,
        inkMode: 'black',
        trim: false,
      },
    );

    const idx = (6 * width + 6) * 4;
    expect(result.data[idx]).toBe(12);
    expect(result.data[idx + 1]).toBe(16);
    expect(result.data[idx + 2]).toBe(24);
    expect(result.data[idx + 3]).toBe(255);
  });
});
