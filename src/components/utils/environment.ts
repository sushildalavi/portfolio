import * as THREE from "three";
import { RGBELoader } from "three-stdlib";

let pending: Promise<THREE.DataTexture> | undefined;

/**
 * The lighting image, downloaded and decoded once. Both 3D scenes use it, and
 * decoding it a second time stalls the page.
 */
export function loadEnvironment() {
  pending ??= new RGBELoader()
    .loadAsync("/models/char_enviorment.hdr")
    .then((texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      return texture;
    });
  return pending;
}
