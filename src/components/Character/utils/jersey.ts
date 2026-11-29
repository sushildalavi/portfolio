import * as THREE from "three";

/*
 * Turns the long-sleeved sweater into a white Real Madrid shirt. Everything is
 * placed using the mesh's resting (T-pose) coordinates, so it moves with the
 * skeleton.
 */
const SLEEVE_END = 2.75; // between the shoulder (x 1.4) and the elbow (x 3.2)
const ARM_AXIS = { y: 11.12, z: -0.29 };

/** The arm below the sleeve is the sweater mesh, so slim it to look bare. */
const slimForearms = (geometry: THREE.BufferGeometry) => {
  const position = geometry.attributes.position;
  const { smoothstep, lerp } = THREE.MathUtils;
  for (let i = 0; i < position.count; i++) {
    const reach = Math.abs(position.getX(i));
    if (reach <= SLEEVE_END) continue;
    const girth = lerp(0.76, 0.62, smoothstep(reach, 3.8, 5.4));
    const scale = lerp(1, girth, smoothstep(reach, SLEEVE_END, 2.84));
    position.setY(i, ARM_AXIS.y + (position.getY(i) - ARM_AXIS.y) * scale);
    position.setZ(i, ARM_AXIS.z + (position.getZ(i) - ARM_AXIS.z) * scale);
  }
  position.needsUpdate = true;
};

const canvasTexture = (
  width: number,
  height: number,
  draw: (context: CanvasRenderingContext2D) => void
) => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

/** A simplified drawing of the club crest. */
const drawCrest = (c: CanvasRenderingContext2D) => {
  const gold = "#d4a017";
  const navy = "#14306e";

  // Crown
  c.fillStyle = gold;
  c.beginPath();
  c.moveTo(150, 190);
  c.lineTo(122, 78);
  c.lineTo(190, 122);
  c.lineTo(256, 44);
  c.lineTo(322, 122);
  c.lineTo(390, 78);
  c.lineTo(362, 190);
  c.closePath();
  c.fill();
  for (const [x, y] of [
    [122, 70],
    [256, 36],
    [390, 70],
  ]) {
    c.beginPath();
    c.arc(x, y, 18, 0, Math.PI * 2);
    c.fill();
  }

  // Round badge with its diagonal band
  c.save();
  c.beginPath();
  c.arc(256, 326, 156, 0, Math.PI * 2);
  c.fillStyle = "#ffffff";
  c.fill();
  c.clip();
  c.translate(256, 326);
  c.rotate(Math.PI / 5);
  c.fillStyle = navy;
  c.fillRect(-190, -34, 380, 68);
  c.restore();

  c.lineWidth = 22;
  c.strokeStyle = gold;
  c.beginPath();
  c.arc(256, 326, 156, 0, Math.PI * 2);
  c.stroke();

  c.font = "900 112px Georgia, serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.lineWidth = 12;
  c.strokeStyle = "#ffffff";
  c.strokeText("MCF", 256, 334);
  c.fillStyle = gold;
  c.fillText("MCF", 256, 334);
};

const drawLettering = (c: CanvasRenderingContext2D) => {
  c.font = "800 118px Geist, Arial, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#14306e";
  c.fillText("REAL MADRID", 512, 96, 990);
};

export const applyJersey = (shirt: THREE.Mesh, skinColor: string) => {
  slimForearms(shirt.geometry);

  const material = (shirt.material as THREE.MeshStandardMaterial).clone();
  material.color.set("#f2f2ee");
  material.roughness = 0.75;
  material.metalness = 0;

  const uniforms = {
    // On narrow screens the headline sits on the chest, so leave it plain there.
    letteringStrength: { value: window.innerWidth > 1024 ? 1 : 0 },
    crestMap: { value: canvasTexture(512, 512, drawCrest) },
    letteringMap: { value: canvasTexture(1024, 192, drawLettering) },
    skinColor: { value: new THREE.Color(skinColor) },
    trimColor: { value: new THREE.Color("#c89b1c") },
  };

  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        "#include <common>\nvarying vec3 vRest;\nvarying vec3 vRestNormal;"
      )
      .replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nvRest = position;\nvRestNormal = normal;"
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vRest;
        varying vec3 vRestNormal;
        uniform sampler2D crestMap;
        uniform sampler2D letteringMap;
        uniform float letteringStrength;
        uniform vec3 skinColor;
        uniform vec3 trimColor;

        vec4 patchAt(sampler2D map, vec2 corner, vec2 size) {
          vec2 uv = (vRest.xy - corner) / size;
          vec4 color = texture2D(map, clamp(uv, 0.0, 1.0));
          vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
          color.a *= inside.x * inside.y * step(0.1, vRestNormal.z);
          return color;
        }`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float reach = abs(vRest.x);
        vec4 crest = patchAt(crestMap, vec2(0.36, 10.9), vec2(0.62, 0.62));
        vec4 lettering = patchAt(letteringMap, vec2(-0.98, 10.36), vec2(1.96, 0.3675));
        diffuseColor.rgb = mix(diffuseColor.rgb, crest.rgb, crest.a);
        diffuseColor.rgb = mix(diffuseColor.rgb, lettering.rgb, lettering.a * letteringStrength);
        float collar = step(11.7, vRest.y) * step(length(vec2(vRest.x, vRest.z + 0.35)), 0.52);
        float cuff = step(${SLEEVE_END - 0.2}, reach);
        diffuseColor.rgb = mix(diffuseColor.rgb, trimColor, max(collar, cuff));
        diffuseColor.rgb = mix(diffuseColor.rgb, skinColor, step(${SLEEVE_END}, reach));`
      );
  };
  material.customProgramCacheKey = () => "real-madrid-jersey";
  shirt.material = material;
};
