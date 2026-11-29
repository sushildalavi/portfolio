import * as THREE from "three";
import { RGBELoader } from "three-stdlib";

let pending: Promise<THREE.DataTexture> | undefined;

/** The image reflects pink and teal. Limiting blue turns the pink to red. */
const removePinkCast = (texture: THREE.DataTexture) => {
  const { data } = texture.image;
  if (!data) return;
  for (let i = 0; i < data.length; i += 4) {
    // Channels are stored as half floats, which sort like integers when positive.
    if (data[i] > data[i + 1]) data[i + 2] = Math.min(data[i + 2], data[i + 1]);
  }
};

/**
 * The lighting image, downloaded and decoded once: decoding it a second time
 * stalls the page.
 */
export function loadEnvironment() {
  pending ??= new RGBELoader()
    .loadAsync("/models/char_enviorment.hdr")
    .then((texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      removePinkCast(texture);
      return texture;
    });
  return pending;
}
