// Regenerate the homepage assets with npm run render:flyer (requires ffmpeg and cwebp).
import { execFileSync } from 'node:child_process';
import { Buffer } from 'node:buffer';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('./lightly-touched-base.png', import.meta.url));
const photo = fileURLToPath(new URL('../../src/assets/headshot-new-flyer-lite.webp', import.meta.url));
const shadow = fileURLToPath(new URL('../../src/assets/headshot-flyer-shadow.webp', import.meta.url));

function pixels(file, filter, format) {
  return execFileSync('ffmpeg', [
    '-v', 'error', '-i', file, '-vf', filter, '-frames:v', '1', '-pix_fmt', format, '-f', 'rawvideo', '-',
  ], { maxBuffer: 24 * 1024 ** 2 });
}

function writeWebp(file, rgba, size, options) {
  const header = `P7\nWIDTH ${size}\nHEIGHT ${size}\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n`;
  execFileSync('cwebp', ['-quiet', '-m', '6', ...options, '-o', file, '--', '-'], {
    input: Buffer.concat([Buffer.from(header), rgba]),
  });
}

const padding = 26;
const size = 1664 + 2 * padding;
const pad = `format=rgba,pad=${size}:${size}:${padding}:${padding}:black@0`;
const rgba = pixels(source, pad, 'rgba');
const mask = pixels(source, `${pad},alphaextract,gblur=sigma=3.5:steps=3`, 'gray');

// A circular brush gives the diagonal shoulders the same stroke width as the base.
const radius = 19;
const brush = [];
for (let y = -radius; y <= radius; y++) {
  for (let x = -radius; x <= radius; x++) {
    if (x * x + y * y <= radius * radius) brush.push(y * size + x);
  }
}

for (let p = 0; p < mask.length; p++) {
  if (mask[p] < 128) continue;
  // Start at the top of each ear, leaving the hair untouched.
  const ear = p % size < size / 2 ? 656 : 641;
  if (p < (ear + padding) * size) continue;
  if (mask[p - 1] >= 128 && mask[p + 1] >= 128 && mask[p - size] >= 128 && mask[p + size] >= 128) continue;
  for (const offset of brush) {
    const i = (p + offset) * 4;
    const alpha = rgba[i + 3] / 255;
    if (alpha === 1) continue;
    for (let c = 0; c < 3; c++) rgba[i + c] = Math.round(rgba[i + c] * alpha);
    rgba[i + 3] = 255;
  }
}

// Apply the previous CSS contrast and saturation in sRGB before resizing.
const clamp = (value) => Math.min(255, Math.max(0, value));
const contrast = (value) => clamp((value - 127.5) * 1.12 + 127.5);
for (let i = 0; i < rgba.length; i += 4) {
  if (!rgba[i + 3]) continue;
  const r = contrast(rgba[i]);
  const g = contrast(rgba[i + 1]);
  const b = contrast(rgba[i + 2]);
  const luma = 0.213 * r + 0.715 * g + 0.072 * b;
  rgba[i] = Math.round(clamp(1.12 * r - 0.12 * luma));
  rgba[i + 1] = Math.round(clamp(1.12 * g - 0.12 * luma));
  rgba[i + 2] = Math.round(clamp(1.12 * b - 0.12 * luma));
}
writeWebp(photo, rgba, size, ['-resize', '384', '384', '-q', '93', '-sharp_yuv']);

// At a typical 96px display width, leave 48px on each side for a 14px blur.
const alpha = pixels(photo, 'alphaextract,scale=96:96:flags=area,pad=192:192:48:48:black,gblur=sigma=14:steps=4', 'gray');
const blurred = Buffer.alloc(alpha.length * 4);
for (let p = 0; p < alpha.length; p++) {
  blurred[p * 4 + 3] = Math.round(alpha[p] * 0.2);
}
writeWebp(shadow, blurred, 192, ['-lossless']);
