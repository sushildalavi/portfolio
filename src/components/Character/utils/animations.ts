import * as THREE from "three";
import { GLTF } from "three-stdlib";
import { eyebrowBoneNames, typingBoneNames } from "../../../data/boneData";

export const setAnimations = ({ scene, animations }: GLTF) => {
  const mixer = new THREE.AnimationMixer(scene);
  const clip = (name: string) =>
    THREE.AnimationClip.findByName(animations, name);
  /** An action that moves only the listed bones. */
  const boneAction = (name: string, bones: string[]) => {
    const { duration, tracks } = clip(name);
    const kept = tracks.filter((track) =>
      bones.some((bone) => track.name.includes(bone))
    );
    return mixer.clipAction(
      new THREE.AnimationClip(`${name}_filtered`, duration, kept)
    );
  };

  const intro = mixer.clipAction(clip("introAnimation"));
  intro.setLoop(THREE.LoopOnce, 1);
  intro.clampWhenFinished = true;

  // Pressing keys, with the fingers and arms moving to match.
  [
    ...["key1", "key2", "key5", "key6"].map((name) =>
      mixer.clipAction(clip(name))
    ),
    boneAction("typing", typingBoneNames),
  ].forEach((action) => (action.play().timeScale = 1.2));

  const startIntro = () => {
    intro.reset().play();
    setTimeout(() => mixer.clipAction(clip("Blink")).play().fadeIn(0.5), 2500);
  };

  /** Raises the eyebrows while the pointer is over the face. */
  const hover = (face: HTMLElement) => {
    const brows = boneAction("browup", eyebrowBoneNames);
    brows.setLoop(THREE.LoopOnce, 1);
    brows.clampWhenFinished = true;
    const raise = () => brows.reset().setEffectiveWeight(4).fadeIn(0.5).play();
    const lower = () => brows.fadeOut(0.6);
    face.addEventListener("mouseenter", raise);
    face.addEventListener("mouseleave", lower);
    return () => {
      face.removeEventListener("mouseenter", raise);
      face.removeEventListener("mouseleave", lower);
    };
  };

  return { mixer, startIntro, hover };
};
