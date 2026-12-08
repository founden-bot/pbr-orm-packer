# pbr-orm-packer

Zero-dependency TypeScript library for packing and unpacking PBR material channels across **glTF 2.0 / Three.js / Babylon.js / Godot 4 / Unreal Engine (ORM)** and **Unity HDRP / URP (Mask Map & Metallic-Smoothness)**.

- **glTF / Unreal / Godot ORM:** `R = Ambient Occlusion`, `G = Roughness`, `B = Metallic`
- **Unity HDRP Mask Map:** `R = Metallic`, `G = Ambient Occlusion`, `B = Detail Mask`, `A = Smoothness (255 - Roughness)`
- **Unity URP Metallic-Smoothness:** `R = Metallic`, `A = Smoothness (255 - Roughness)`
- **Unpack any ORM / Mask Map:** split `R`, `G`, `B`, and `A` back into standalone grayscale buffers with optional Alpha inversion.

## Free Browser PBR & Texture Tools (Zero Server Upload)

- [PBR Texture Previewer (3D WebGL Sphere, Cube, Torus & Plane)](https://almighty.you/pbr-texture-previewer)
- [ORM Texture Packer & Unity Mask Map Generator](https://almighty.you/orm-texture-packer)
- [GLB Texture Extractor (unpack embedded PNG/JPG/WebP/KTX2 maps)](https://almighty.you/glb-texture-extractor)
- [FBX Texture Extractor (unpack embedded FBX textures to PNG/ZIP)](https://almighty.you/fbx-texture-extractor)
- [FBX Texture Embedder (pack loose textures into binary FBX 7.4)](https://almighty.you/fbx-embed-textures)
- [GLB Compressor (Draco, meshopt & WebP texture compression)](https://almighty.you/glb-compressor)
- [3D Model File Size & GPU Texture VRAM Calculator](https://almighty.you/3d-model-file-size-calculator)
- [All 125+ Free Browser 3D Tools](https://almighty.you/tools)

## Usage

```ts
import { packPbrChannels, rgbaToLuminance, unpackRgbaChannels } from "./src/orm-packer.ts";

// Pack separate AO, Roughness, and Metallic buffers into a Unity HDRP Mask Map
// (automatically inverts Roughness into Alpha Smoothness)
const maskRgba = packPbrChannels({
  width: 2048,
  height: 2048,
  ao: rgbaToLuminance(aoImageData.data),
  roughness: rgbaToLuminance(roughnessImageData.data),
  metallic: rgbaToLuminance(metallicImageData.data),
  preset: "unity-hdrp",
});

// Unpack an existing ORM or Mask Map back into 4 grayscale channels
const { r, g, b, a } = unpackRgbaChannels(maskRgba, true);
```

## Guides

- [GLB Compression, Draco, WebP & CDN Hosting for Three.js and Babylon.js](https://almighty.you/blog/glb-compression-draco-webp-and-cdn-hosting-for-threejs-and-babylonjs)
- [Where to Get Game-Ready 3D Characters, Animations & PBR Textures](https://almighty.you/blog/where-to-get-game-ready-3d-characters-animations-and-pbr-textures)
- [Blender Cloud GPU Rendering & Asset Pipeline Guide](https://almighty.you/blog/blender-cloud-gpu-rendering-and-asset-pipeline-guide)

## License

MIT
