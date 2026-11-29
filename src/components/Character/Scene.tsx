import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import setCharacter from "./utils/character";
import setLighting from "./utils/lighting";
import handleResize, { getPixelRatio } from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";

const Scene = () => {
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasDiv.current;
    if (!container) return;

    const { width, height } = container.getBoundingClientRect();
    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(getPixelRatio());
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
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
    let headBone: THREE.Object3D | null = null;
    let screenLight: THREE.Object3D | null = null;
    let mixer: THREE.AnimationMixer | undefined;
    let timelines: gsap.Context | undefined;
    let stopFlicker: (() => void) | undefined;
    let removeHover: (() => void) | undefined;

    let mouse = { x: 0, y: 0 };
    let interpolation = { x: 0.1, y: 0.2 };

    const clock = new THREE.Clock();
    const light = setLighting(scene);
    const { loadCharacter } = setCharacter(renderer, scene, camera);

    const render = () => {
      frame = requestAnimationFrame(render);
      if (headBone) {
        handleHeadRotation(
          headBone,
          mouse.x,
          mouse.y,
          interpolation.x,
          interpolation.y,
          THREE.MathUtils.lerp
        );
        light.setPointLight(screenLight);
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

    loadCharacter()
      .then((gltf) => {
        loading = false;
        if (disposed) return release();
        if (!gltf) return;
        const animations = setAnimations(gltf);
        if (hoverDivRef.current) {
          removeHover = animations.hover(gltf, hoverDivRef.current);
        }
        mixer = animations.mixer;
        const character = gltf.scene;
        scene.add(character);
        headBone = character.getObjectByName("spine006") || null;
        screenLight = character.getObjectByName("screenlight") || null;
        timelines = gsap.context(() => {
          stopFlicker = setCharTimeline(character, camera);
          setAllTimeline();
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
      resizeTimer = window.setTimeout(
        () => handleResize(renderer, camera, container),
        150
      );
    };
    const onMouseMove = (event: MouseEvent) => {
      handleMouseMove(event, (x, y) => (mouse = { x, y }));
    };
    let touchTimer = 0;
    let dragging = false;
    const onTouchStart = () => {
      touchTimer = window.setTimeout(() => (dragging = true), 200);
    };
    const onTouchMove = (event: TouchEvent) => {
      if (dragging) handleTouchMove(event, (x, y) => (mouse = { x, y }));
    };
    const onTouchEnd = () => {
      window.clearTimeout(touchTimer);
      dragging = false;
      handleTouchEnd((x, y, interpolationX, interpolationY) => {
        mouse = { x, y };
        interpolation = { x: interpolationX, y: interpolationY };
      });
    };

    const landingDiv = document.getElementById("landingDiv");
    window.addEventListener("resize", onResize);
    document.addEventListener("mousemove", onMouseMove, { passive: true });
    landingDiv?.addEventListener("touchstart", onTouchStart, { passive: true });
    landingDiv?.addEventListener("touchmove", onTouchMove, { passive: true });
    landingDiv?.addEventListener("touchend", onTouchEnd);

    start();

    return () => {
      disposed = true;
      stop();
      observer.disconnect();
      window.clearTimeout(resizeTimer);
      window.clearTimeout(touchTimer);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("mousemove", onMouseMove);
      landingDiv?.removeEventListener("touchstart", onTouchStart);
      landingDiv?.removeEventListener("touchmove", onTouchMove);
      landingDiv?.removeEventListener("touchend", onTouchEnd);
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
    <>
      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;
