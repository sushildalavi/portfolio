import * as THREE from "three";
import { gsap } from "gsap";
import { loadEnvironment } from "../../utils/environment";

export const setLighting = (scene: THREE.Scene) => {
  const rimLight = new THREE.DirectionalLight(0xff3b42, 0);
  rimLight.position.set(-0.47, -0.32, -1);
  const screenGlow = new THREE.PointLight(0xff1f2f, 0, 100, 3);
  screenGlow.position.set(3, 12, 4);
  scene.add(rimLight, screenGlow);

  loadEnvironment().then((texture) => {
    scene.environment = texture;
    scene.environmentIntensity = 0;
    scene.environmentRotation.set(5.76, 85.85, 1);
  });

  /** The screen's flicker lights the face once the screen is showing. */
  const followScreen = (screen: THREE.Object3D | undefined) => {
    const material = (screen as THREE.Mesh | undefined)?.material as
      THREE.MeshStandardMaterial | undefined;
    screenGlow.intensity =
      material && material.opacity > 0.9 ? material.emissiveIntensity * 20 : 0;
  };

  const turnOnLights = () => {
    const fade = { duration: 2, ease: "power2.inOut" };
    gsap.to(scene, { environmentIntensity: 0.64, ...fade });
    gsap.to(rimLight, { intensity: 1, ...fade });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  };

  return { followScreen, turnOnLights };
};
