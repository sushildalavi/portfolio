import * as THREE from "three";

const { lerp } = THREE.MathUtils;
const TURN = Math.PI / 6;

/** Turns the character's head toward the mouse, or toward a held finger. */
export const createHeadTracking = (touchArea: HTMLElement) => {
  const pointer = { x: 0, y: 0 };
  const ease = { x: 0.1, y: 0.2 };
  let dragging = false;
  let holdTimer = 0;
  let returnTimer = 0;

  const point = (x: number, y: number) => {
    pointer.x = (x / window.innerWidth) * 2 - 1;
    pointer.y = 1 - (y / window.innerHeight) * 2;
  };
  const onMouseMove = (event: MouseEvent) =>
    point(event.clientX, event.clientY);
  const onTouchStart = () => {
    holdTimer = window.setTimeout(() => (dragging = true), 200);
  };
  const onTouchMove = (event: TouchEvent) => {
    if (dragging) point(event.touches[0].clientX, event.touches[0].clientY);
  };
  // Shortly after the finger lifts, drift slowly back to the centre.
  const onTouchEnd = () => {
    window.clearTimeout(holdTimer);
    dragging = false;
    returnTimer = window.setTimeout(() => {
      Object.assign(pointer, { x: 0, y: 0 });
      Object.assign(ease, { x: 0.03, y: 0.03 });
      returnTimer = window.setTimeout(
        () => Object.assign(ease, { x: 0.1, y: 0.2 }),
        1000
      );
    }, 2000);
  };

  document.addEventListener("mousemove", onMouseMove, { passive: true });
  touchArea.addEventListener("touchstart", onTouchStart, { passive: true });
  touchArea.addEventListener("touchmove", onTouchMove, { passive: true });
  touchArea.addEventListener("touchend", onTouchEnd);

  return {
    update(head: THREE.Object3D) {
      if (window.scrollY < 200) {
        const tilt = pointer.y >= 0.4 ? -TURN : -Math.max(pointer.y, -0.3);
        head.rotation.x = lerp(head.rotation.x, tilt - TURN / 2, ease.x);
        head.rotation.y = lerp(head.rotation.y, pointer.x * TURN, ease.y);
      } else if (window.innerWidth > 1024) {
        // Once scrolled, he looks down at the desk.
        head.rotation.x = lerp(head.rotation.x, -0.4, 0.03);
        head.rotation.y = lerp(head.rotation.y, -0.3, 0.03);
      }
    },
    dispose() {
      window.clearTimeout(holdTimer);
      window.clearTimeout(returnTimer);
      document.removeEventListener("mousemove", onMouseMove);
      touchArea.removeEventListener("touchstart", onTouchStart);
      touchArea.removeEventListener("touchmove", onTouchMove);
      touchArea.removeEventListener("touchend", onTouchEnd);
    },
  };
};
