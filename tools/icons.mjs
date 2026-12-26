// Custom minimalist Rupee & comparison-bar icon for in-capital-gains (#f5f3ec ink on #2f5746 sage).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const stroke = n * 0.044;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Minimalist Rupee symbol (top bar, mid bar, curved/angled stem, diagonal leg)
      const topBar = distToSegment(u, v, n * 0.28, n * 0.24, n * 0.72, n * 0.24);
      const midBar = distToSegment(u, v, n * 0.28, n * 0.40, n * 0.68, n * 0.40);
      const upperStem = distToSegment(u, v, n * 0.54, n * 0.24, n * 0.54, n * 0.40);
      const hook = distToSegment(u, v, n * 0.54, n * 0.40, n * 0.30, n * 0.54);
      const leg = distToSegment(u, v, n * 0.30, n * 0.54, n * 0.66, n * 0.78);
      // Warm gold accent bar representing tax comparison baseline
      const goldBar = distToSegment(u, v, n * 0.24, n * 0.82, n * 0.76, n * 0.82);

      const isRupee = Math.min(topBar, midBar, upperStem, hook, leg) < stroke;
      const isGold = goldBar < stroke * 0.68;
      const color = isGold ? 0xd9a441 : isRupee ? 0xf5f3ec : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
