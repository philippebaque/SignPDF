#!/usr/bin/env python3
"""Generate clean vector-styled app icons (PNG, ICNS, ICO) for SignPDF without external dependencies."""
from pathlib import Path
import math
import struct
import zlib


def make_png_bytes(width: int, height: int, rgba: bytes) -> bytes:
    def chunk(tag: bytes, data: bytes) -> bytes:
        crc = zlib.crc32(tag + data) & 0xFFFFFFFF
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", crc)

    raw_rows = bytearray()
    stride = width * 4
    for y in range(height):
        raw_rows.append(0)
        raw_rows.extend(rgba[y * stride : (y + 1) * stride])

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    idat = zlib.compress(bytes(raw_rows), 9)
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", ihdr) + chunk(b"IDAT", idat) + chunk(b"IEND", b"")


def render_icon(size: int) -> bytes:
    buf = bytearray(size * size * 4)
    rad = size * 0.22
    cx0, cy0 = rad, rad
    cx1, cy1 = size - rad, size - rad

    for y in range(size):
        for x in range(size):
            px = x + 0.5
            py = y + 0.5
            dx = max(cx0 - px, 0.0, px - cx1)
            dy = max(cy0 - py, 0.0, py - cy1)
            dist = math.hypot(dx, dy) - rad
            if dist > 1.0:
                continue
            alpha = max(0.0, min(1.0, 1.0 - dist))

            t = (px + py) / (2.0 * size)
            r = int(37 + (79 - 37) * t)
            g = int(99 + (70 - 99) * t)
            b = int(235 + (229 - 235) * t)

            nx = px / size
            ny = py / size
            if 0.24 <= nx <= 0.76 and 0.16 <= ny <= 0.84:
                r, g, b = 248, 250, 252
                if 0.29 <= nx <= 0.62 and 0.24 <= ny <= 0.29:
                    r, g, b = 148, 163, 184
                elif 0.29 <= nx <= 0.70 and 0.35 <= ny <= 0.385:
                    r, g, b = 203, 213, 225
                elif 0.29 <= nx <= 0.64 and 0.43 <= ny <= 0.465:
                    r, g, b = 203, 213, 225

                if 0.29 <= nx <= 0.71 and 0.54 <= ny <= 0.76:
                    wave = (
                        0.66
                        - 0.055 * math.sin((nx - 0.29) * 18.0)
                        - 0.025 * math.cos((nx - 0.29) * 32.0)
                    )
                    if abs(ny - wave) < 0.022:
                        r, g, b = 29, 78, 216

            idx = (y * size + x) * 4
            buf[idx] = r
            buf[idx + 1] = g
            buf[idx + 2] = b
            buf[idx + 3] = int(round(alpha * 255))

    return bytes(buf)


def write_ico(path: Path, png_256: bytes) -> None:
    header = struct.pack("<HHH", 0, 1, 1)
    entry = struct.pack("<BBBBHHII", 0, 0, 0, 0, 1, 32, len(png_256), 6 + 16)
    path.write_bytes(header + entry + png_256)


def write_icns(path: Path, entries: list[tuple[bytes, bytes]]) -> None:
    body = bytearray()
    for ostype, data in entries:
        body.extend(ostype)
        body.extend(struct.pack(">I", len(data) + 8))
        body.extend(data)
    total_len = 8 + len(body)
    path.write_bytes(b"icns" + struct.pack(">I", total_len) + bytes(body))


def main() -> None:
    build_dir = Path("build")
    build_dir.mkdir(exist_ok=True)

    png_128 = make_png_bytes(128, 128, render_icon(128))
    png_256 = make_png_bytes(256, 256, render_icon(256))
    png_512 = make_png_bytes(512, 512, render_icon(512))
    png_1024 = make_png_bytes(1024, 1024, render_icon(1024))

    (build_dir / "icon.png").write_bytes(png_512)
    write_ico(build_dir / "icon.ico", png_256)
    write_icns(
        build_dir / "icon.icns",
        [
            (b"ic07", png_128),
            (b"ic08", png_256),
            (b"ic09", png_512),
            (b"ic10", png_1024),
        ],
    )


if __name__ == "__main__":
    main()
