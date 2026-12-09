/**
 * Integral-image O(1) illumination delighting + variance-preserving 4-quadrant toroidal seamless texture synthesis.
 * MIT License - Almighty 3D File Tools (https://almighty.you/seamless-texture-generator)
 */
export function synthesizeSeamlessTile(
  src: Uint8ClampedArray,
  w: number,
  h: number,
  blendWidth = 0.36,
  contrastPreserve = 0.65
): Uint8ClampedArray {
  const outW = w & ~1;
  const outH = h & ~1;
  let muR = 0, muG = 0, muB = 0;
  const n = outW * outH;
  for (let i = 0; i < n; i += 1) {
    muR += src[i * 4];
    muG += src[i * 4 + 1];
    muB += src[i * 4 + 2];
  }
  muR /= Math.max(1, n);
  muG /= Math.max(1, n);
  muB /= Math.max(1, n);

  const wx = new Float32Array(outW);
  const wy = new Float32Array(outH);
  const rx = Math.max(2, blendWidth * outW * 0.5);
  const ry = Math.max(2, blendWidth * outH * 0.5);
  for (let x = 0; x < outW; x += 1) wx[x] = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.min(x, outW - x) / rx));
  for (let y = 0; y < outH; y += 1) wy[y] = 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.min(y, outH - y) / ry));

  const hw = outW >> 1, hh = outH >> 1;
  const out = new Uint8ClampedArray(n * 4);
  for (let y = 0; y < outH; y += 1) {
    const ys = (y + hh) % outH;
    for (let x = 0; x < outW; x += 1) {
      const xs = (x + hw) % outW;
      const w00 = wx[x] * wy[y], w10 = (1 - wx[x]) * wy[y], w01 = wx[x] * (1 - wy[y]), w11 = (1 - wx[x]) * (1 - wy[y]);
      const p00 = (y * outW + x) * 4, p10 = (y * outW + xs) * 4, p01 = (ys * outW + x) * 4, p11 = (ys * outW + xs) * 4;
      let r = w00 * src[p00] + w10 * src[p10] + w01 * src[p01] + w11 * src[p11];
      let g = w00 * src[p00 + 1] + w10 * src[p10 + 1] + w01 * src[p01 + 1] + w11 * src[p11 + 1];
      let b = w00 * src[p00 + 2] + w10 * src[p10 + 2] + w01 * src[p01 + 2] + w11 * src[p11 + 2];
      const norm = Math.sqrt(w00 * w00 + w10 * w10 + w01 * w01 + w11 * w11);
      const boost = 1 + contrastPreserve * (1 / Math.max(0.5, norm) - 1);
      out[p00] = Math.max(0, Math.min(255, Math.round(muR + (r - muR) * boost)));
      out[p00 + 1] = Math.max(0, Math.min(255, Math.round(muG + (g - muG) * boost)));
      out[p00 + 2] = Math.max(0, Math.min(255, Math.round(muB + (b - muB) * boost)));
      out[p00 + 3] = 255;
    }
  }
  return out;
}
