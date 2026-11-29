import * as THREE from "three";
import { GLTF, GLTFLoader } from "three-stdlib";
import { decryptFile } from "./decrypt";
import { loadEnvironment } from "../../utils/environment";

// The model ships unpainted; one color per mesh. Edit these to taste.
const SKIN = "#b97f5c";
const MESH_COLORS: Record<string, string> = {
  Plane007: SKIN,
  Ear001: SKIN,
  Neck: SKIN,
  Hand: SKIN,
  BODYSHIRT: "#115e59",
  Pant: "#111827",
  Shoe: "#1f2937",
  Sole: "#e5e7eb",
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
          child.material = material;
        }
        child.frustumCulled = true;
      });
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
