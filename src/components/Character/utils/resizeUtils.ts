import * as THREE from "three";

/**
 * Retina screens ask for 2x or more. Large canvases are capped at 1.5x, which
 * looks close and costs far less. Small ones can afford 2x.
 */
export const getPixelRatio = () =>
  Math.min(window.devicePixelRatio, window.innerWidth <= 1024 ? 2 : 1.5);

/** ScrollTrigger refreshes itself on resize, so only the canvas needs updating. */
export default function handleResize(
  renderer: THREE.WebGLRenderer,
  camera: THREE.PerspectiveCamera,
  container: HTMLDivElement
) {
  const { width, height } = container.getBoundingClientRect();
  renderer.setPixelRatio(getPixelRatio());
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
