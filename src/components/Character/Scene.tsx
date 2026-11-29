import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { setAnimations } from "./utils/animations";
import { loadCharacter } from "./utils/character";
import { createHeadTracking } from "./utils/headTracking";
import { setLighting } from "./utils/lighting";
import { setCharTimeline } from "../utils/GsapScroll";

/**
 * Retina screens ask for 2x or more. Large canvases are capped at 1.5x, which
 * looks close and costs far less. Small ones can afford 2x.
 */
const pixelRatio = () =>
  Math.min(window.devicePixelRatio, window.innerWidth <= 1024 ? 2 : 1.5);

const Scene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const face = faceRef.current!;
    const { width, height } = container.getBoundingClientRect();
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(pixelRatio());
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    // Asking for compile logs makes the browser wait for each shader.
    renderer.debug.checkShaderErrors = import.meta.env.DEV;
    container.appendChild(renderer.domElement);

    const camera = new THREE.PerspectiveCamera(14.5, width / height, 0.1, 1000);
    camera.position.set(0, 13.1, 24.7);
    camera.zoom = 1.1;
    camera.updateProjectionMatrix();

    let disposed = false;
    let loading = true;
    let visible = true;
    let frame = 0;
    let resizeTimer = 0;
    let headBone: THREE.Object3D | undefined;
    let screenLight: THREE.Object3D | undefined;
    let mixer: THREE.AnimationMixer | undefined;
    let timelines: gsap.Context | undefined;
    let stopFlicker: (() => void) | undefined;
    let removeHover: (() => void) | undefined;

    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const headTracking = createHeadTracking(
      document.getElementById("landingDiv")!
    );

    const render = () => {
      frame = requestAnimationFrame(render);
      if (headBone) {
        headTracking.update(headBone);
        light.followScreen(screenLight);
      }
      mixer?.update(clock.getDelta());
      renderer.render(scene, camera);
    };
    const start = () => {
      if (frame || !visible || disposed) return;
      clock.getDelta(); // drop the time spent paused
      render();
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    // Draw only while the character is actually on screen.
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: "-2px 0px" }
    );
    observer.observe(container);

    const release = () => {
      renderer.dispose();
      renderer.forceContextLoss();
    };

    loadCharacter(renderer, scene, camera)
      .then((gltf) => {
        loading = false;
        if (disposed) return release();
        const animations = setAnimations(gltf);
        removeHover = animations.hover(face);
        mixer = animations.mixer;
        const character = gltf.scene;
        scene.add(character);
        headBone = character.getObjectByName("spine006");
        screenLight = character.getObjectByName("screenlight");
        timelines = gsap.context(() => {
          stopFlicker = setCharTimeline(character, camera);
        });
        gsap.fromTo(
          renderer.domElement,
          { opacity: 0 },
          { opacity: 1, duration: 0.8 }
        );
        light.turnOnLights();
        animations.startIntro();
      })
      .catch((error) => {
        console.error(error);
        // The skill cards are revealed by the character timeline, so show them.
        document.querySelector(".what-box-in")?.classList.add("what-fallback");
      });

    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        // ScrollTrigger refreshes itself, so only the canvas needs updating.
        const size = container.getBoundingClientRect();
        renderer.setPixelRatio(pixelRatio());
        renderer.setSize(size.width, size.height);
        camera.aspect = size.width / size.height;
        camera.updateProjectionMatrix();
      }, 150);
    };
    window.addEventListener("resize", onResize);
    start();

    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      headTracking.dispose();
      removeHover?.();
      stopFlicker?.();
      timelines?.revert();
      mixer?.stopAllAction();
      scene.clear();
      renderer.domElement.remove();
      // A renderer that is still compiling shaders is released once loading ends.
      if (!loading) release();
    };
  }, []);

  return (
    <div className="character-model" ref={containerRef}>
      <div className="character-rim"></div>
      <div className="character-hover" ref={faceRef}></div>
    </div>
  );
};

export default Scene;
