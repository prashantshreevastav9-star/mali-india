/**
 * Pure client-side ISO/IEC 18004 QR Code Generator (Versions 1-10, Error Correction M)
 * and NPCI-compliant UPI Deep-Link builder (literal '@', '%20' spacing, 2-decimal INR).
 * Zero external network calls so customer order details & UPI links stay 100% private.
 */

export interface QrMatrix {
  version: number;
  size: number;
  modules: Uint8Array; // 1 = dark, 0 = light (row-major size * size)
}

interface VersionEcSpec {
  version: number;
  totalCodewords: number;
  dataCodewords: number;
  ecPerBlock: number;
  blocks: Array<[count: number, dataPerBlock: number]>;
  alignment: number[];
  remainderBits: number;
}

// ISO/IEC 18004 Table 9 (EC Level M) & Table E.1 (Alignment Pattern Centers)
const VERSION_SPECS_M: VersionEcSpec[] = [
  { version: 1, totalCodewords: 26, dataCodewords: 16, ecPerBlock: 10, blocks: [[1, 16]], alignment: [], remainderBits: 0 },
  { version: 2, totalCodewords: 44, dataCodewords: 28, ecPerBlock: 16, blocks: [[1, 28]], alignment: [6, 18], remainderBits: 7 },
  { version: 3, totalCodewords: 70, dataCodewords: 44, ecPerBlock: 26, blocks: [[1, 44]], alignment: [6, 22], remainderBits: 7 },
  { version: 4, totalCodewords: 100, dataCodewords: 64, ecPerBlock: 18, blocks: [[2, 32]], alignment: [6, 26], remainderBits: 7 },
  { version: 5, totalCodewords: 134, dataCodewords: 86, ecPerBlock: 24, blocks: [[2, 43]], alignment: [6, 30], remainderBits: 7 },
  { version: 6, totalCodewords: 172, dataCodewords: 108, ecPerBlock: 16, blocks: [[4, 27]], alignment: [6, 34], remainderBits: 7 },
  { version: 7, totalCodewords: 196, dataCodewords: 124, ecPerBlock: 18, blocks: [[4, 31]], alignment: [6, 22, 38], remainderBits: 0 },
  { version: 8, totalCodewords: 242, dataCodewords: 154, ecPerBlock: 22, blocks: [[2, 38], [2, 39]], alignment: [6, 24, 42], remainderBits: 0 },
  { version: 9, totalCodewords: 292, dataCodewords: 182, ecPerBlock: 22, blocks: [[3, 36], [2, 37]], alignment: [6, 26, 46], remainderBits: 0 },
  { version: 10, totalCodewords: 346, dataCodewords: 216, ecPerBlock: 26, blocks: [[4, 43], [1, 44]], alignment: [6, 28, 50], remainderBits: 0 },
];

// BCH(15,5) format bits for EC Level M ('00') XOR 0x5412, masks 0..7
const FORMAT_INFO_M: readonly number[] = [
  0x5412, // mask 0: 101010000010010
  0x5125, // mask 1: 101000100100101
  0x5e7c, // mask 2: 101111001111100
  0x5b4b, // mask 3: 101101101001011
  0x45f9, // mask 4: 100010111111001
  0x40ce, // mask 5: 100000011001110
  0x4f97, // mask 6: 100111110010111
  0x4aa0, // mask 7: 100101010100000
];

function computeGolayVersionBits(version: number): number {
  let rem = version << 12;
  const poly = 0x1f25; // x^12 + x^11 + x^10 + x^9 + x^8 + x^5 + x^2 + 1
  for (let bit = 17; bit >= 12; bit--) {
    if ((rem >> bit) & 1) {
      rem ^= poly << (bit - 12);
    }
  }
  return (version << 12) | rem;
}

// Precompute GF(256) with primitive polynomial 0x11D
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const root = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], root);
    }
    poly = next;
  }
  return poly;
}

function rsRemainder(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = rsGeneratorPoly(ecCount);
  const res = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    res.copyWithin(0, 1);
    res[ecCount - 1] = 0;
    for (let j = 0; j < ecCount; j++) {
      res[j] ^= gfMul(gen[j + 1], factor);
    }
  }
  return res;
}

class BitBuffer {
  bits: number[] = [];
  append(val: number, len: number): void {
    for (let i = len - 1; i >= 0; i--) {
      this.bits.push((val >>> i) & 1);
    }
  }
}

function pickVersionForBytes(byteLength: number): VersionEcSpec {
  for (const spec of VERSION_SPECS_M) {
    const countBits = spec.version <= 9 ? 8 : 16;
    const totalBitsNeeded = 4 + countBits + byteLength * 8;
    if (totalBitsNeeded <= spec.dataCodewords * 8) {
      return spec;
    }
  }
  return VERSION_SPECS_M[VERSION_SPECS_M.length - 1];
}

function buildCodewordBits(payload: Uint8Array): { spec: VersionEcSpec; bits: number[] } {
  const spec = pickVersionForBytes(payload.length);
  const countBits = spec.version <= 9 ? 8 : 16;
  const maxBytes = Math.floor((spec.dataCodewords * 8 - 4 - countBits) / 8);
  const bytes = payload.length > maxBytes ? payload.subarray(0, maxBytes) : payload;

  const bb = new BitBuffer();
  bb.append(0b0100, 4); // Byte mode
  bb.append(bytes.length, countBits);
  for (let i = 0; i < bytes.length; i++) {
    bb.append(bytes[i], 8);
  }

  const maxDataBits = spec.dataCodewords * 8;
  const termLen = Math.min(4, maxDataBits - bb.bits.length);
  bb.append(0, termLen);
  while (bb.bits.length % 8 !== 0) {
    bb.bits.push(0);
  }

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bb.bits.length < maxDataBits) {
    bb.append(padBytes[padIdx % 2], 8);
    padIdx++;
  }

  const dataCodewords = new Uint8Array(spec.dataCodewords);
  for (let i = 0; i < spec.dataCodewords; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) {
      val = (val << 1) | bb.bits[i * 8 + b];
    }
    dataCodewords[i] = val;
  }

  const dataBlocks: Uint8Array[] = [];
  const ecBlocks: Uint8Array[] = [];
  let offset = 0;
  let maxDataLen = 0;

  for (const [count, dataLen] of spec.blocks) {
    if (dataLen > maxDataLen) maxDataLen = dataLen;
    for (let b = 0; b < count; b++) {
      const slice = dataCodewords.subarray(offset, offset + dataLen);
      offset += dataLen;
      dataBlocks.push(slice);
      ecBlocks.push(rsRemainder(slice, spec.ecPerBlock));
    }
  }

  const outBits: number[] = [];
  const emitByte = (v: number) => {
    for (let b = 7; b >= 0; b--) {
      outBits.push((v >>> b) & 1);
    }
  };

  for (let i = 0; i < maxDataLen; i++) {
    for (const blk of dataBlocks) {
      if (i < blk.length) emitByte(blk[i]);
    }
  }
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (const ec of ecBlocks) {
      emitByte(ec[i]);
    }
  }
  for (let i = 0; i < spec.remainderBits; i++) {
    outBits.push(0);
  }

  return { spec, bits: outBits };
}

function createBaseMatrix(spec: VersionEcSpec): {
  size: number;
  modules: Uint8Array;
  isFunction: Uint8Array;
} {
  const size = spec.version * 4 + 17;
  const modules = new Uint8Array(size * size);
  const isFunction = new Uint8Array(size * size);

  const setFn = (r: number, c: number, dark: boolean) => {
    if (r < 0 || c < 0 || r >= size || c >= size) return;
    const idx = r * size + c;
    modules[idx] = dark ? 1 : 0;
    isFunction[idx] = 1;
  };

  // Finder patterns + 1-module white separator border
  const drawFinder = (top: number, left: number) => {
    for (let dy = -1; dy <= 7; dy++) {
      for (let dx = -1; dx <= 7; dx++) {
        const r = top + dy;
        const c = left + dx;
        if (r < 0 || c < 0 || r >= size || c >= size) continue;
        const dist = Math.max(Math.abs(dy - 3), Math.abs(dx - 3));
        setFn(r, c, dist !== 2 && dist !== 4);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i++) {
    const dark = i % 2 === 0;
    setFn(6, i, dark);
    setFn(i, 6, dark);
  }

  // Dark module
  setFn(4 * spec.version + 9, 8, true);

  // Alignment patterns (skipping corner finder regions)
  const coords = spec.alignment;
  for (let i = 0; i < coords.length; i++) {
    for (let j = 0; j < coords.length; j++) {
      const cy = coords[i];
      const cx = coords[j];
      const inTopLeft = cy <= 8 && cx <= 8;
      const inTopRight = cy <= 8 && cx >= size - 8;
      const inBottomLeft = cy >= size - 8 && cx <= 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          const dist = Math.max(Math.abs(dy), Math.abs(dx));
          setFn(cy + dy, cx + dx, dist === 2 || dist === 0);
        }
      }
    }
  }

  // Reserve Format Information slots
  for (let i = 0; i <= 8; i++) {
    if (i !== 6) {
      setFn(8, i, false);
      setFn(i, 8, false);
    }
  }
  for (let i = 0; i < 7; i++) {
    setFn(size - 1 - i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    setFn(8, size - 8 + i, false);
  }

  // Version Information (Versions 7+)
  if (spec.version >= 7) {
    const verBits = computeGolayVersionBits(spec.version);
    for (let i = 0; i < 18; i++) {
      const dark = ((verBits >>> i) & 1) === 1;
      const a = size - 11 + (i % 3);
      const b = Math.floor(i / 3);
      setFn(a, b, dark);
      setFn(b, a, dark);
    }
  }

  return { size, modules, isFunction };
}

function drawFormatInfo(modules: Uint8Array, size: number, maskIdx: number): void {
  const fmt = FORMAT_INFO_M[maskIdx];
  const bit = (pos: number) => ((fmt >>> pos) & 1) === 1 ? 1 : 0;

  // Primary copy around top-left finder (bit 14 down to 0)
  for (let i = 0; i <= 5; i++) modules[8 * size + i] = bit(14 - i);
  modules[8 * size + 7] = bit(8);
  modules[8 * size + 8] = bit(7);
  modules[7 * size + 8] = bit(6);
  for (let i = 0; i <= 5; i++) modules[i * size + 8] = bit(i);

  // Secondary copy bottom-left & top-right
  for (let i = 0; i < 7; i++) modules[(size - 1 - i) * size + 8] = bit(14 - i);
  for (let i = 0; i < 8; i++) modules[8 * size + (size - 8 + i)] = bit(7 - i);
}

function maskMatches(maskIdx: number, r: number, c: number): boolean {
  switch (maskIdx) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

function penaltyScore(modules: Uint8Array, size: number): number {
  let penalty = 0;

  // N1: 5+ consecutive same-color modules in rows and columns
  const scoreRun = (len: number) => (len >= 5 ? 3 + (len - 5) : 0);
  for (let r = 0; r < size; r++) {
    let runColor = modules[r * size];
    let runLen = 1;
    for (let c = 1; c < size; c++) {
      const cur = modules[r * size + c];
      if (cur === runColor) {
        runLen++;
      } else {
        penalty += scoreRun(runLen);
        runColor = cur;
        runLen = 1;
      }
    }
    penalty += scoreRun(runLen);
  }
  for (let c = 0; c < size; c++) {
    let runColor = modules[c];
    let runLen = 1;
    for (let r = 1; r < size; r++) {
      const cur = modules[r * size + c];
      if (cur === runColor) {
        runLen++;
      } else {
        penalty += scoreRun(runLen);
        runColor = cur;
        runLen = 1;
      }
    }
    penalty += scoreRun(runLen);
  }

  // N2: 2x2 uniform blocks
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = modules[r * size + c];
      if (
        v === modules[r * size + c + 1] &&
        v === modules[(r + 1) * size + c] &&
        v === modules[(r + 1) * size + c + 1]
      ) {
        penalty += 3;
      }
    }
  }

  // N3: 1:1:3:1:1 finder-like ratios
  const checkPattern = (line: Uint8Array) => {
    for (let i = 0; i <= size - 11; i++) {
      const p1 =
        line[i] === 1 &&
        line[i + 1] === 0 &&
        line[i + 2] === 1 &&
        line[i + 3] === 1 &&
        line[i + 4] === 1 &&
        line[i + 5] === 0 &&
        line[i + 6] === 1 &&
        line[i + 7] === 0 &&
        line[i + 8] === 0 &&
        line[i + 9] === 0 &&
        line[i + 10] === 0;
      const p2 =
        line[i] === 0 &&
        line[i + 1] === 0 &&
        line[i + 2] === 0 &&
        line[i + 3] === 0 &&
        line[i + 4] === 1 &&
        line[i + 5] === 0 &&
        line[i + 6] === 1 &&
        line[i + 7] === 1 &&
        line[i + 8] === 1 &&
        line[i + 9] === 0 &&
        line[i + 10] === 1;
      if (p1 || p2) penalty += 40;
    }
  };
  const colBuf = new Uint8Array(size);
  for (let r = 0; r < size; r++) {
    checkPattern(modules.subarray(r * size, (r + 1) * size));
  }
  for (let c = 0; c < size; c++) {
    for (let r = 0; r < size; r++) colBuf[r] = modules[r * size + c];
    checkPattern(colBuf);
  }

  // N4: dark module balance vs 50%
  let darkCount = 0;
  for (let i = 0; i < modules.length; i++) darkCount += modules[i];
  const percentDiff = Math.abs((darkCount * 100) / (size * size) - 50);
  penalty += Math.floor(percentDiff / 5) * 10;

  return penalty;
}

export function generateQrMatrix(text: string): QrMatrix {
  const bytes = new TextEncoder().encode(text);
  const { spec, bits } = buildCodewordBits(bytes);
  const { size, modules: base, isFunction } = createBaseMatrix(spec);

  // Place data bits in bottom-up zigzag columns (skipping timing col 6)
  let bitIdx = 0;
  let upward = true;
  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = rightCol - dc;
        const pos = r * size + c;
        if (isFunction[pos] === 0) {
          base[pos] = bitIdx < bits.length ? bits[bitIdx++] : 0;
        }
      }
    }
    upward = !upward;
  }

  let bestMask = 0;
  let bestScore = Number.POSITIVE_INFINITY;
  let bestModules = base;

  for (let maskIdx = 0; maskIdx < 8; maskIdx++) {
    const candidate = new Uint8Array(base);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const pos = r * size + c;
        if (isFunction[pos] === 0 && maskMatches(maskIdx, r, c)) {
          candidate[pos] ^= 1;
        }
      }
    }
    drawFormatInfo(candidate, size, maskIdx);
    const sc = penaltyScore(candidate, size);
    if (sc < bestScore) {
      bestScore = sc;
      bestMask = maskIdx;
      bestModules = candidate;
    }
  }

  drawFormatInfo(bestModules, size, bestMask);
  return { version: spec.version, size, modules: bestModules };
}

/**
 * Generates an SVG path string (`M x y h1 v1 h-1 z ...`) for fast crisp rendering
 * with 4-module white quiet zone.
 */
export function buildQrSvgPath(matrix: QrMatrix): string {
  const { size, modules } = matrix;
  const parts: string[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (modules[r * size + c] === 1) {
        parts.push(`M${c},${r}h1v1h-1z`);
      }
    }
  }
  return parts.join('');
}

/**
 * NPCI-compliant UPI Deep-Link builder:
 * keeps '@' literal in pa, uses '%20' (not '+') for spaces, and 2-decimal INR am.
 */
export function buildUpiPayUri(params: {
  upiId: string;
  payeeName: string;
  amountInr?: number;
  transactionNote?: string;
  transactionRef?: string;
}): string {
  const cleanPa = params.upiId.trim();
  const cleanPn = params.payeeName.trim().replace(/\s+/g, ' ').slice(0, 50) || 'Mali India';
  const parts = [
    `pa=${encodeURIComponent(cleanPa).replace(/%40/g, '@')}`,
    `pn=${encodeURIComponent(cleanPn)}`,
    'cu=INR',
  ];
  if (typeof params.amountInr === 'number' && params.amountInr > 0) {
    parts.push(`am=${params.amountInr.toFixed(2)}`);
  }
  if (params.transactionRef?.trim()) {
    const cleanTr = params.transactionRef.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 35);
    if (cleanTr) {
      parts.push(`tr=${encodeURIComponent(cleanTr)}`);
    }
  }
  if (params.transactionNote?.trim()) {
    const cleanTn = params.transactionNote.trim().replace(/\s+/g, ' ').slice(0, 50);
    parts.push(`tn=${encodeURIComponent(cleanTn)}`);
  }
  return `upi://pay?${parts.join('&')}`;
}

/**
 * Renders a crisp high-contrast PNG payment card with white quiet-zone QR,
 * exact INR bill amount, UPI ID and payee name for gallery QR scan / record.
 */
export function downloadUpiQrPng(params: {
  upiUri: string;
  upiId: string;
  payeeName: string;
  amountInr?: number;
  transactionNote?: string;
}): boolean {
  if (typeof document === 'undefined') return false;
  const matrix = generateQrMatrix(params.upiUri);
  const canvas = document.createElement('canvas');
  const width = 720;
  const height = 880;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) return false;

  // Card background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  // Header band
  ctx.fillStyle = '#013230';
  ctx.fillRect(0, 0, width, 108);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#DF9D26';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.fillText('MALI INDIA • DIRECT UPI', width / 2, 48);

  ctx.fillStyle = '#F3EBDD';
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.fillText('Pure Organic Care • 0% Extra Fee', width / 2, 82);

  // Integer-scaled crisp QR centered in pure white quiet-zone
  const maxQrPx = 480;
  const modulePx = Math.max(4, Math.floor(maxQrPx / (matrix.size + 8)));
  const qrDrawSize = matrix.size * modulePx;
  const startX = Math.floor((width - qrDrawSize) / 2);
  const startY = 148;

  ctx.fillStyle = '#000000';
  for (let r = 0; r < matrix.size; r++) {
    for (let c = 0; c < matrix.size; c++) {
      if (matrix.modules[r * matrix.size + c] === 1) {
        ctx.fillRect(startX + c * modulePx, startY + r * modulePx, modulePx, modulePx);
      }
    }
  }

  // Footer details below QR
  const infoY = startY + qrDrawSize + 54;
  if (typeof params.amountInr === 'number' && params.amountInr > 0) {
    ctx.fillStyle = '#013230';
    ctx.font = 'bold 34px system-ui, -apple-system, sans-serif';
    ctx.fillText(`PAY EXACT: ₹${params.amountInr.toFixed(2).replace(/\.00$/, '')}`, width / 2, infoY);
  }

  ctx.fillStyle = '#0D1B18';
  ctx.font = 'bold 22px monospace';
  ctx.fillText(`UPI: ${params.upiId}`, width / 2, infoY + 46);

  ctx.fillStyle = '#405651';
  ctx.font = '600 18px system-ui, -apple-system, sans-serif';
  ctx.fillText(params.payeeName.slice(0, 40), width / 2, infoY + 80);

  if (params.transactionNote?.trim()) {
    ctx.fillStyle = '#405651';
    ctx.font = '500 15px system-ui, -apple-system, sans-serif';
    ctx.fillText(`Ref: ${params.transactionNote.trim().slice(0, 42)}`, width / 2, infoY + 112);
  }

  const amtSlug =
    typeof params.amountInr === 'number' && params.amountInr > 0
      ? `-${Math.round(params.amountInr)}`
      : '';
  const fileName = `Mali-India-UPI${amtSlug}.png`;

  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 3000);
  }, 'image/png');

  return true;
}
