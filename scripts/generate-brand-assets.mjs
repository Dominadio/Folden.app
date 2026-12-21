import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

// Exact geometry from assets/logo.svg (viewBox 64x64)
// Top bar: x=7..57, y=7..20, top r=6.5, bottom r=1.5
// Gap: y=20..23 (3px)
// Lower container: x=7..57, y=23..57, top r=1.5, bottom r=6.5
function sdRoundedBoxPerCorner(px, py, x0, y0, x1, y1, rTL, rTR, rBR, rBL) {
  const cx = (x0 + x1) * 0.5;
  const cy = (y0 + y1) * 0.5;
  const hw = (x1 - x0) * 0.5;
  const hh = (y1 - y0) * 0.5;
  const x = px - cx;
  const y = py - cy;
  let r;
  if (x >= 0) {
    r = y >= 0 ? rBR : rTR;
  } else {
    r = y >= 0 ? rBL : rTL;
  }
  const qx = Math.abs(x) - hw + r;
  const qy = Math.abs(y) - hh + r;
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
    Math.min(Math.max(qx, qy), 0) -
    r
  );
}

function sampleCoverage(u, v) {
  // u, v in [0, 64]
  const dTop = sdRoundedBoxPerCorner(u, v, 7, 7, 57, 20, 6.5, 6.5, 1.5, 1.5);
  const dBot = sdRoundedBoxPerCorner(u, v, 7, 23, 57, 57, 1.5, 1.5, 6.5, 6.5);
  return dTop <= 0 || dBot <= 0 ? 1 : 0;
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

function renderLogoPng(size, rgb = [0x14, 0x15, 0x18], supersample = 4) {
  const stride = 1 + size * 4;
  const raw = Buffer.alloc(stride * size);
  const invSS = 1 / (supersample * supersample);
  const scale = 64 / size;

  for (let y = 0; y < size; y++) {
    const rowOff = y * stride;
    raw[rowOff] = 0; // filter None
    for (let x = 0; x < size; x++) {
      let acc = 0;
      for (let sy = 0; sy < supersample; sy++) {
        const v = (y + (sy + 0.5) / supersample) * scale;
        for (let sx = 0; sx < supersample; sx++) {
          const u = (x + (sx + 0.5) / supersample) * scale;
          acc += sampleCoverage(u, v);
        }
      }
      const alpha = Math.round(acc * invSS * 255);
      const pxOff = rowOff + 1 + x * 4;
      raw[pxOff] = rgb[0];
      raw[pxOff + 1] = rgb[1];
      raw[pxOff + 2] = rgb[2];
      raw[pxOff + 3] = alpha;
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

const logo256 = renderLogoPng(256, [0x14, 0x15, 0x18], 4);
const logoPath = path.join(ROOT, "assets", "logo.png");
fs.writeFileSync(logoPath, logo256);

const icoSizes = [16, 32, 48];
const icoFrames = icoSizes.map((size) => ({
  size,
  png: renderLogoPng(size, [0x14, 0x15, 0x18], 8)
}));
const icoBuf = buildIcoFromPngs(icoFrames);
const icoPath = path.join(ROOT, "favicon.ico");
fs.writeFileSync(icoPath, icoBuf);

console.log(`Generated ${path.relative(ROOT, logoPath)} (${logo256.length} bytes)`);
console.log(`Generated ${path.relative(ROOT, icoPath)} (${icoBuf.length} bytes)`);
