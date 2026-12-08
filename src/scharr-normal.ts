/**
 * 3x3 Scharr tangent-space Normal Map (OpenGL Y+ and DirectX Y-), Cavity AO,
 * and Roughness generator + lossless OpenGL <-> DirectX Green-channel converter.
 */
export function flipNormalMapGreenChannel(rgba: Uint8ClampedArray): Uint8ClampedArray {
  for (let i = 1; i < rgba.length; i += 4) rgba[i] = 255 - rgba[i];
  return rgba;
}

export function generateScharrNormalRgba(
  heightField: Float32Array,
  width: number,
  height: number,
  strength = 3.2,
  convention: "opengl" | "directx" = "opengl",
  tileWrap = true,
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(width * height * 4);
  const sample = (x: number, y: number) => {
    const sx = tileWrap ? ((x % width) + width) % width : Math.max(0, Math.min(width - 1, x));
    const sy = tileWrap ? ((y % height) + height) % height : Math.max(0, Math.min(height - 1, y));
    return heightField[sy * width + sx];
  };
  const ySign = convention === "directx" ? 1 : -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const tl = sample(x - 1, y - 1), tc = sample(x, y - 1), tr = sample(x + 1, y - 1);
      const ml = sample(x - 1, y), mr = sample(x + 1, y);
      const bl = sample(x - 1, y + 1), bc = sample(x, y + 1), br = sample(x + 1, y + 1);
      const dX = (3 * tr + 10 * mr + 3 * br - (3 * tl + 10 * ml + 3 * bl)) / 16;
      const dY = (3 * bl + 10 * bc + 3 * br - (3 * tl + 10 * tc + 3 * tr)) / 16;
      const nx = -dX * strength, ny = ySign * dY * strength, nz = 1.0;
      const inv = 1 / Math.hypot(nx, ny, nz);
      const p = (y * width + x) * 4;
      out[p] = Math.round((nx * inv * 0.5 + 0.5) * 255);
      out[p + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
      out[p + 2] = Math.round((nz * inv * 0.5 + 0.5) * 255);
      out[p + 3] = 255;
    }
  }
  return out;
}
