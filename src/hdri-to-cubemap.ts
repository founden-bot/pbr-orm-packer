/**
 * Zero-dependency 32-bit Radiance .HDR (RGBE RLE) decoder, ACES Filmic tone-mapper,
 * and 2:1 Equirectangular-to-6-Cubemap-Faces (px, nx, py, ny, pz, nz) projector.
 *
 * Powers https://almighty.you/hdri-to-cubemap (MIT License).
 */

export type CubemapFaceId = "px" | "nx" | "py" | "ny" | "pz" | "nz";

/** Narkowicz ACES Filmic HDR -> [0, 1] linear curve followed by sRGB gamma 1/2.2. */
export function acesToSrgbByte(linearVal: number, exposureEv = 0): number {
  const x = Math.max(0, linearVal * Math.pow(2, exposureEv));
  const mapped = Math.min(1, Math.max(0, (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)));
  return Math.round(Math.pow(mapped, 1 / 2.2) * 255);
}

/** Convert cubemap face UV (u, v in [-1, 1]) into normalized 3D world direction (dx, dy, dz). */
export function faceUvToDirection(face: CubemapFaceId, u: number, v: number): [number, number, number] {
  let x = 0, y = 0, z = 0;
  switch (face) {
    case "px": x =  1; y = -v; z = -u; break;
    case "nx": x = -1; y = -v; z =  u; break;
    case "py": x =  u; y =  1; z =  v; break;
    case "ny": x =  u; y = -1; z = -v; break;
    case "pz": x =  u; y = -v; z =  1; break;
    case "nz": x = -u; y = -v; z = -1; break;
  }
  const inv = 1 / Math.hypot(x, y, z);
  return [x * inv, y * inv, z * inv];
}

/** Map 3D unit direction (dx, dy, dz) to 2:1 Equirectangular panorama coordinates (px, py). */
export function directionToEquirect(
  dx: number,
  dy: number,
  dz: number,
  width: number,
  height: number,
  yawRadians = 0,
): [number, number] {
  let phi = Math.atan2(dz, dx) + yawRadians;
  phi = ((phi + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  const theta = Math.acos(Math.max(-1, Math.min(1, dy)));
  const u = (phi + Math.PI) / (2 * Math.PI);
  const v = theta / Math.PI;
  return [u * width, v * height];
}
