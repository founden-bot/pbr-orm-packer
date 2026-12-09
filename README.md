# pbr-orm-packer

Zero-dependency TypeScript library for PBR material synthesis, channel packing, normal map baking, delighting, and HDRI cubemap skybox projection across **glTF 2.0 / Three.js / Babylon.js / Godot 4 / Unreal Engine 5** and **Unity HDRP / URP**.

- **ORM & Unity Mask Map Channel Packing (`src/orm-packer.ts`):** Pack or unpack `R = AO`, `G = Roughness`, `B = Metallic` (glTF/Unreal/Godot) and `R = Metallic, G = AO, B = Detail, A = Smoothness` (Unity HDRP).
- **O(1) Integral-Image Delighting & Seamless 4K Synthesis (`src/seamless-texture.ts`):** Remove camera flash gradients and synthesize variance-preserving toroidal tileable textures.
- **Equirectangular HDRI to 6-Face Cubemap Skybox (`src/hdri-to-cubemap.ts`):** Project 2:1 `.hdr` / `.png` / `.jpg` 360 panoramas onto seamless `px, nx, py, ny, pz, nz` cubemap faces with ACES Filmic tone-mapping.

## Free Browser PBR, Skybox & 3D Texture Tools (Zero Server Upload)

- [Normal Map & PBR Generator (OpenGL Y+ & DirectX Y- 3x3 Scharr up to 4K)](https://almighty.you/normal-map-generator)
- [Seamless Tileable 4K Texture Generator (Delighting + 3x3 Floor Repeat)](https://almighty.you/seamless-texture-generator)
- [HDRI & 360 Panorama to 6-Face Cubemap Skybox Converter (.HDR RGBE + ACES)](https://almighty.you/hdri-to-cubemap)
- [ORM Texture Packer & Unity HDRP Mask Map Generator](https://almighty.you/orm-texture-packer)
- [PBR Texture Previewer (3D WebGL Sphere, Cube, Torus & Plane + VRAM)](https://almighty.you/pbr-texture-previewer)
- [GLB Texture Extractor (unpack embedded PNG/JPG/WebP/KTX2 maps)](https://almighty.you/glb-texture-extractor)
- [FBX Texture Extractor (unpack embedded FBX textures to PNG/ZIP)](https://almighty.you/fbx-texture-extractor)
- [FBX Texture Embedder (pack loose textures into binary FBX 7.4)](https://almighty.you/fbx-embed-textures)
- [GLB Compressor (Draco, meshopt & WebP texture compression)](https://almighty.you/glb-compressor)
- [All 145+ Free Browser 3D Tools (glTF, FBX, VRM, Blend, STEP, STL, USDZ)](https://almighty.you/tools)

## PBR & WebGL Technical Guides

- [ORM Texture Packing, Unity HDRP Mask Maps & PBR Material Guide](https://almighty.you/blog/orm-texture-packing-unity-mask-map-and-pbr-material-guide)
- [Normal Map Generator: OpenGL (Y+) vs DirectX (Y-) & 3x3 Scharr Guide](https://almighty.you/blog/normal-map-generator-opengl-vs-directx-and-pbr-texture-guide)
- [Make Any Photo a Seamless Tileable PBR Texture: Integral-Image Delighting Guide](https://almighty.you/blog/make-any-photo-a-seamless-tileable-pbr-texture-delighting-guide)
- [GLB Compression, Draco, WebP & CDN Hosting for Three.js and Babylon.js](https://almighty.you/blog/glb-compression-draco-webp-and-cdn-hosting-for-threejs-and-babylonjs)

## License

MIT
