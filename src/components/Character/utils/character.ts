import * as THREE from "three";
import { GLTF, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";
import { loadEnvironment } from "../../utils/environment";
import { setupDesk } from "./desk";
import { addGlasses } from "./glasses";
import { applyJersey } from "./jersey";

// The model ships unpainted; one color per mesh. Edit these to taste.
const SKIN = "#b97f5c";
const MESH_COLORS: Record<string, string> = {
  Plane007: SKIN,
  Ear001: SKIN,
  Neck: SKIN,
  Hand: SKIN,
  Pant: "#0c0c0f",
  Shoe: "#151518",
  Sole: "#e5e7eb",
  Plane: "#8f0f1a", // chair
  Cube002: "#161619",
  Plane002: "#17171a", // desk top
  Plane003: "#2b2b31", // desk legs
  ground: "#ff3040",
};

const setCharacter = (
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.PerspectiveCamera
) => {
  const loader = new GLTFLoader();

  const loadCharacter = async (): Promise<GLTF> => {
    const encryptedBlob = await decryptFile(
      "/models/character.enc",
      "Character3D#@"
    );
    const blobUrl = URL.createObjectURL(new Blob([encryptedBlob]));
    try {
      const gltf = await loader.loadAsync(blobUrl);
      const character = gltf.scene;
      character.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const color = MESH_COLORS[child.name];
        if (color) {
          const material = (
            child.material as THREE.MeshStandardMaterial
          ).clone();
          material.color.set(color);
          // The desk's glossy coat mirrors the studio lights and washes it white.
          if (material instanceof THREE.MeshPhysicalMaterial) {
            material.clearcoat = 0;
          }
          child.material = material;
        }
      });
      const shirt = character.getObjectByName("BODYSHIRT") as THREE.Mesh;
      if (shirt) applyJersey(shirt, SKIN);
      addGlasses(character);
      setupDesk(character);
      // Compile once, after colors and lighting are final, or it happens again
      // on the first frame while the page waits.
      await loadEnvironment().catch(() => undefined);
      await renderer.compileAsync(character, camera, scene);
      character.getObjectByName("footR")!.position.y = 3.36;
      character.getObjectByName("footL")!.position.y = 3.36;
      return gltf;
    } finally {
      URL.revokeObjectURL(blobUrl);
    }
  };

  return { loadCharacter };
};

export default setCharacter;
