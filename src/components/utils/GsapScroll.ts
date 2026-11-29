import * as THREE from "three";
import gsap from "gsap";
import { findMonitorFrame } from "../Character/utils/desk";

type Part = THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

/** A timeline that advances as the trigger scrolls out through the top. */
const scrubbed = (trigger: string, start = "top top") =>
  gsap.timeline({
    scrollTrigger: {
      trigger,
      start,
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

/** Moves the character and desk as the page scrolls. Returns a cleanup. */
export function setCharTimeline(
  character: THREE.Object3D,
  camera: THREE.PerspectiveCamera
) {
  const frame = findMonitorFrame(character);
  const screenLight = character.getObjectByName("screenlight") as Part;
  // The monitor and its glow stay hidden until the desk comes into view.
  [...(frame.parent!.children as Part[]), screenLight].forEach(
    ({ material }) => {
      material.transparent = true;
      material.opacity = 0;
    }
  );

  let intensity = 0;
  const flicker = setInterval(() => (intensity = Math.random()), 200);
  gsap.timeline({ repeat: -1, repeatRefresh: true }).to(screenLight.material, {
    emissiveIntensity: () => intensity * 8,
    duration: () => Math.random() * 0.6,
    delay: () => Math.random() * 0.1,
  });
  const cleanup = () => clearInterval(flicker);
  // Narrow screens keep the character still.
  if (window.innerWidth <= 1024) return cleanup;

  const neck = character.getObjectByName("spine005")!;
  const lid = character.getObjectByName("macbookLid")!;
  const lidMaterials: THREE.Material[] = lid.userData.materials;

  scrubbed(".landing-section")
    .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
    .to(camera.position, { z: 22 }, 0)
    .fromTo(".character-model", { x: 0 }, { x: "-25%", duration: 1 }, 0)
    .to(".landing-container", { opacity: 0, duration: 0.4 }, 0)
    .to(".landing-container", { y: "40%", duration: 0.8 }, 0)
    .fromTo(".about-me", { y: "-50%", opacity: 0 }, { y: "0%", opacity: 1 }, 0);

  scrubbed(".about-section", "center 55%")
    .to(
      camera.position,
      { z: 75, y: 8.4, duration: 6, delay: 2, ease: "power3.inOut" },
      0
    )
    .to(".about-section", { y: "30%", duration: 6 }, 0)
    .to(".about-section", { opacity: 0, delay: 3, duration: 2 }, 0)
    .fromTo(
      ".character-model",
      { pointerEvents: "inherit" },
      { pointerEvents: "none", x: "-12%", delay: 2, duration: 5 },
      0
    )
    .to(character.rotation, { y: 0.92, x: 0.12, delay: 3, duration: 3 }, 0)
    .to(neck.rotation, { x: 0.6, delay: 2, duration: 3 }, 0)
    .to(frame.material, { opacity: 1, duration: 0.8, delay: 3.2 }, 0)
    .to(
      lidMaterials,
      {
        opacity: 1,
        duration: 0.8,
        delay: 3.2,
        onUpdate: () => {
          lid.visible = lidMaterials[0].opacity > 0.01;
        },
      },
      0
    )
    .to(screenLight.material, { opacity: 1, duration: 0.8, delay: 4.5 }, 0)
    .fromTo(
      ".what-box-in",
      { display: "none" },
      { display: "flex", duration: 0.1, delay: 6 },
      0
    )
    .fromTo(
      frame.position,
      { y: -10, z: 2 },
      { y: 0, z: 0, delay: 1.5, duration: 3 },
      0
    )
    .fromTo(
      ".character-rim",
      { opacity: 1, scaleX: 1.4 },
      { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
      0.3
    );

  scrubbed(".whatIDO")
    .fromTo(
      ".character-model",
      { y: "0%" },
      { y: "-100%", duration: 4, ease: "none", delay: 1 },
      0
    )
    .fromTo(".whatIDO", { y: 0 }, { y: "15%", duration: 2 }, 0)
    .to(character.rotation, { x: -0.04, duration: 2, delay: 1 }, 0);

  return cleanup;
}
