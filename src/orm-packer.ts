/**
 * Zero-dependency RGBA pixel buffer channel packer & unpacker for PBR workflows:
 * - glTF 2.0 / Three.js / Babylon.js / Godot 4 / Unreal Engine ORM (R=AO, G=Roughness, B=Metallic)
 * - Unity HDRP Lit Mask Map (R=Metallic, G=AO, B=Detail Mask, A=Smoothness = 255 - Roughness)
 * - Unity URP Metallic-Smoothness (R=Metallic, A=Smoothness)
 */

export type EnginePreset = "gltf-orm" | "unity-hdrp" | "unity-urp";

export interface PackInput {
  width: number;
  height: number;
  /** Single-channel 0..255 buffers (length = width * height). Missing maps use engine defaults. */
  ao?: Uint8Array | Uint8ClampedArray;
  roughness?: Uint8Array | Uint8ClampedArray;
  metallic?: Uint8Array | Uint8ClampedArray;
  detail?: Uint8Array | Uint8ClampedArray;
  smoothness?: Uint8Array | Uint8ClampedArray;
  preset?: EnginePreset;
}

/** Extract BT.601 luminance (0..255) from an RGBA pixel buffer (length = width * height * 4). */
export function rgbaToLuminance(rgba: Uint8Array | Uint8ClampedArray): Uint8Array {
  const pixels = rgba.length >>> 2;
  const out = new Uint8Array(pixels);
  for (let i = 0, p = 0; p < pixels; i += 4, p += 1) {
    out[p] = Math.round(rgba[i] * 0.299 + rgba[i + 1] * 0.587 + rgba[i + 2] * 0.114);
  }
  return out;
}

/** Pack grayscale PBR maps into a single interleaved RGBA8 buffer (length = width * height * 4). */
export function packPbrChannels(input: PackInput): Uint8ClampedArray {
  const { width, height, preset = "gltf-orm" } = input;
  const count = width * height;
  const out = new Uint8ClampedArray(count * 4);

  for (let p = 0; p < count; p += 1) {
    const ao = input.ao ? input.ao[p] : 255;
    const rough = input.roughness ? input.roughness[p] : 128;
    const metal = input.metallic ? input.metallic[p] : 0;
    const detail = input.detail ? input.detail[p] : 0;
    const smooth = input.smoothness ? input.smoothness[p] : 255 - rough;

    const idx = p * 4;
    if (preset === "gltf-orm") {
      out[idx] = ao;
      out[idx + 1] = rough;
      out[idx + 2] = metal;
      out[idx + 3] = 255;
    } else if (preset === "unity-hdrp") {
      out[idx] = metal;
      out[idx + 1] = ao;
      out[idx + 2] = detail;
      out[idx + 3] = smooth;
    } else {
      out[idx] = metal;
      out[idx + 1] = 0;
      out[idx + 2] = 0;
      out[idx + 3] = smooth;
    }
  }
  return out;
}

/** Unpack an interleaved RGBA8 ORM or Mask Map buffer into four grayscale channel arrays. */
export function unpackRgbaChannels(
  rgba: Uint8Array | Uint8ClampedArray,
  invertAlphaToRoughness = false,
): { r: Uint8Array; g: Uint8Array; b: Uint8Array; a: Uint8Array } {
  const count = rgba.length >>> 2;
  const r = new Uint8Array(count);
  const g = new Uint8Array(count);
  const b = new Uint8Array(count);
  const a = new Uint8Array(count);
  for (let p = 0, i = 0; p < count; p += 1, i += 4) {
    r[p] = rgba[i];
    g[p] = rgba[i + 1];
    b[p] = rgba[i + 2];
    a[p] = invertAlphaToRoughness ? 255 - rgba[i + 3] : rgba[i + 3];
  }
  return { r, g, b, a };
}
