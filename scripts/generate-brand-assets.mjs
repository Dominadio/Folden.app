import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// Canonical Swiss two-piece mark geometry from assets/logo.svg (viewBox 64x64):
//   Top bar:         x=7..57, y=7..20, top r=6.5, bottom r=1.5
//   Seam gap:        y=20..23 (3px in 64x64)
//   Lower container: x=7..57, y=23..57, top r=1.5, bottom r=6.5
//
// For raster app/touch/ICO icons, place the #141518 mark (~72% inner scale) on a
// Warm Editorial #f7f6f3 rounded squircle tile (r=14 in 64x64) with a subtle 1px
// hairline border rgba(20, 21, 24, 0.16) so it stays crisp on both dark tabs/iOS
// black compositing and light backgrounds.

const TILE_RGB = [0xf7, 0xf6, 0xf3];
const INK_RGB = [0x14, 0x15, 0x18];
const BORDER_ALPHA = 0.16;

function sdRoundedBoxPerCorner(px, py, x0, y0, x1, y1, rTL, rTR, rBR, rBL) {
  const cx = (x0 + x1) * 0.5;
  const cy = (y0 + y1) * 0.5;
  const hw = (x1 - x0) * 0.5;
  const hh = (y1 - y0) * 0.5;
  const x = px - cx;
  const y = py - cy;
  const r = x >= 0 ? (y >= 0 ? rBR : rTR) : (y >= 0 ? rBL : rTL);
  const qx = Math.abs(x) - hw + r;
  const qy = Math.abs(y) - hh + r;
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
    Math.min(Math.max(qx, qy), 0) -
    r
  );
}

// Compute inner mark bounds in pixel coordinates with seam pixel-snapping for small sizes
function buildMarkGeometry(size) {
  const scale = size / 64;
  // Inner mark ~72% of 64x64 tile centered at (32, 32)
  const innerScale = 0.72;
  const mapCoord = (c) => (32 + (c - 32) * innerScale) * scale;

  let x0 = mapCoord(7);
  let x1 = mapCoord(57);
  let topY0 = mapCoord(7);
  let topY1 = mapCoord(20);
  let botY0 = mapCoord(23);
  let botY1 = mapCoord(57);

  let rOuter = 6.5 * innerScale * scale;
  let rInner = 1.5 * innerScale * scale;

  // Pixel-snap seam gap on small ICO frames so the split stays >= 1 full crisp pixel
  if (size <= 48) {
    const gapPx = Math.max(1, Math.round(botY0 - topY1));
    const midY = (topY1 + botY0) * 0.5;
    topY1 = Math.floor(midY - gapPx * 0.5);
    botY0 = topY1 + gapPx;
    x0 = Math.round(x0);
    x1 = Math.round(x1);
    topY0 = Math.round(topY0);
    botY1 = Math.round(botY1);
    if (size <= 20) {
      // Keep top bar at least 2 full pixels tall on 16px icons
      topY0 = Math.min(topY0, topY1 - 2);
      rOuter = 1.0;
      rInner = 0.2;
    } else {
      rOuter = Math.max(1.2, rOuter);
      rInner = Math.max(0.4, Math.min(rInner, (topY1 - topY0) * 0.25));
    }
  }

  // Tile bounds: slight inset on large tiles for clean AA, full-bleed on tiny ICO
  const pad = size <= 24 ? 0.5 : 1.0 * scale;
  const tileX0 = pad;
  const tileY0 = pad;
  const tileX1 = size - pad;
  const tileY1 = size - pad;
  const tileR = (14 / 64) * (tileX1 - tileX0);
  const borderWidth = Math.max(1.0, 1.0 * scale);

  return {
    tileX0,
    tileY0,
    tileX1,
    tileY1,
    tileR,
    borderWidth,
    x0,
    x1,
    topY0,
    topY1,
    botY0,
    botY1,
    rOuter,
    rInner
  };
}

function sampleTilePixel(px, py, g) {
  const dTile = sdRoundedBoxPerCorner(
    px,
    py,
    g.tileX0,
    g.tileY0,
    g.tileX1,
    g.tileY1,
    g.tileR,
    g.tileR,
    g.tileR,
    g.tileR
  );
  if (dTile > 0) return [0, 0, 0, 0];

  const dTop = sdRoundedBoxPerCorner(
    px,
    py,
    g.x0,
    g.topY0,
    g.x1,
    g.topY1,
    g.rOuter,
    g.rOuter,
    g.rInner,
    g.rInner
  );
  const dBot = sdRoundedBoxPerCorner(
    px,
    py,
    g.x0,
    g.botY0,
    g.x1,
    g.botY1,
    g.rInner,
    g.rInner,
    g.rOuter,
    g.rOuter
  );

  if (dTop <= 0 || dBot <= 0) {
    return [INK_RGB[0], INK_RGB[1], INK_RGB[2], 1];
  }

  // Inside tile, outside mark: apply subtle 1px hairline border near tile edge
  if (dTile > -g.borderWidth) {
    const r = TILE_RGB[0] * (1 - BORDER_ALPHA) + INK_RGB[0] * BORDER_ALPHA;
    const gr = TILE_RGB[1] * (1 - BORDER_ALPHA) + INK_RGB[1] * BORDER_ALPHA;
    const b = TILE_RGB[2] * (1 - BORDER_ALPHA) + INK_RGB[2] * BORDER_ALPHA;
    return [r, gr, b, 1];
  }

  return [TILE_RGB[0], TILE_RGB[1], TILE_RGB[2], 1];
}

// CRC32 table for PNG chunks
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([lenBuf, body, crcBuf]);
}

function renderLogoTilePng(size, supersample = 4) {
  const g = buildMarkGeometry(size);
  const stride = 1 + size * 4;
  const raw = Buffer.alloc(stride * size);
  const samples = supersample * supersample;

  for (let y = 0; y < size; y++) {
    const rowOff = y * stride;
    raw[rowOff] = 0; // filter None
    for (let x = 0; x < size; x++) {
      let rAcc = 0;
      let gAcc = 0;
      let bAcc = 0;
      let aAcc = 0;
      for (let sy = 0; sy < supersample; sy++) {
        const py = y + (sy + 0.5) / supersample;
        for (let sx = 0; sx < supersample; sx++) {
          const px = x + (sx + 0.5) / supersample;
          const [sr, sg, sb, sa] = sampleTilePixel(px, py, g);
          rAcc += sr * sa;
          gAcc += sg * sa;
          bAcc += sb * sa;
          aAcc += sa;
        }
      }
      const pxOff = rowOff + 1 + x * 4;
      const outA = aAcc / samples;
      if (aAcc > 0) {
        raw[pxOff] = Math.round(rAcc / aAcc);
        raw[pxOff + 1] = Math.round(gAcc / aAcc);
        raw[pxOff + 2] = Math.round(bAcc / aAcc);
        raw[pxOff + 3] = Math.round(outA * 255);
      } else {
        raw[pxOff] = 0;
        raw[pxOff + 1] = 0;
        raw[pxOff + 2] = 0;
        raw[pxOff + 3] = 0;
      }
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", idat),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}

function buildIcoFromPngs(frames) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: ICO
  header.writeUInt16LE(frames.length, 4);

  const dir = Buffer.alloc(16 * frames.length);
  let offset = 6 + dir.length;
  for (let i = 0; i < frames.length; i++) {
    const { size, png } = frames[i];
    const base = i * 16;
    dir[base] = size >= 256 ? 0 : size;
    dir[base + 1] = size >= 256 ? 0 : size;
    dir[base + 2] = 0;
    dir[base + 3] = 0;
    dir.writeUInt16LE(1, base + 4); // planes
    dir.writeUInt16LE(32, base + 6); // bpp
    dir.writeUInt32LE(png.length, base + 8);
    dir.writeUInt32LE(offset, base + 12);
    offset += png.length;
  }
  return Buffer.concat([header, dir, ...frames.map((f) => f.png)]);
}

const logo256 = renderLogoTilePng(256, 4);
const logoPath = path.join(ROOT, "assets", "logo.png");
fs.writeFileSync(logoPath, logo256);

const icoSizes = [16, 32, 48];
const icoFrames = icoSizes.map((size) => ({
  size,
  png: renderLogoTilePng(size, 8)
}));
const icoBuf = buildIcoFromPngs(icoFrames);
const icoPath = path.join(ROOT, "favicon.ico");
fs.writeFileSync(icoPath, icoBuf);

console.log(`Generated ${path.relative(ROOT, logoPath)} (${logo256.length} bytes)`);
console.log(`Generated ${path.relative(ROOT, icoPath)} (${icoBuf.length} bytes)`);
