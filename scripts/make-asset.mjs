import fs from "node:fs";
import zlib from "node:zlib";

const width = 960;
const height = 420;
const out = "assets/word-map.png";

function crc32(buffer) {
  let crc = ~0;
  for (const byte of buffer) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return ~crc >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function writePng(pixels) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 4 + 1);
    raw[row] = 0;
    pixels.copy(raw, row + 1, y * width * 4, (y + 1) * width * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;

  fs.mkdirSync("assets", { recursive: true });
  fs.writeFileSync(
    out,
    Buffer.concat([
      Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
      chunk("IHDR", ihdr),
      chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
      chunk("IEND", Buffer.alloc(0)),
    ])
  );
}

const pixels = Buffer.alloc(width * height * 4);
const cards = [
  [96, 72, 210, 104, 62, 238, 175],
  [330, 42, 188, 90, 24, 136, 170],
  [620, 86, 224, 84, 238, 106, 92],
  [168, 230, 230, 96, 241, 177, 74],
  [488, 240, 286, 92, 61, 155, 233],
];

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const i = (y * width + x) * 4;
    const wave = Math.sin(x / 56) * 8 + Math.cos(y / 43) * 7;
    pixels[i] = 239 + wave;
    pixels[i + 1] = 245 + wave / 2;
    pixels[i + 2] = 242 + wave / 3;
    pixels[i + 3] = 255;

    const line = Math.abs((x * 0.62 + y * 1.2) % 118);
    if (line < 1.1) {
      pixels[i] = 216;
      pixels[i + 1] = 229;
      pixels[i + 2] = 226;
    }
  }
}

for (const [cx, cy, cw, ch, r, g, b] of cards) {
  for (let y = cy; y < cy + ch; y += 1) {
    for (let x = cx; x < cx + cw; x += 1) {
      if (x < 0 || y < 0 || x >= width || y >= height) continue;
      const i = (y * width + x) * 4;
      const edge = x < cx + 4 || y < cy + 4 || x > cx + cw - 5 || y > cy + ch - 5;
      const stripe = Math.floor((x - cx) / 22) % 2 === 0 && y > cy + ch - 22;
      pixels[i] = edge ? 31 : stripe ? Math.max(r - 16, 0) : r;
      pixels[i + 1] = edge ? 43 : stripe ? Math.max(g - 16, 0) : g;
      pixels[i + 2] = edge ? 50 : stripe ? Math.max(b - 16, 0) : b;
      pixels[i + 3] = 255;
    }
  }
}

writePng(pixels);
console.log(`Created ${out}`);
