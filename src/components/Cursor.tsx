import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

/** Share of the remaining distance covered per 60fps frame. Higher is snappier. */
const FOLLOW = 0.35;

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = cursorRef.current!;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const mouse = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    const setX = gsap.quickSetter(cursor, "x", "px");
    const setY = gsap.quickSetter(cursor, "y", "px");
    let frame = 0;
    let last = 0;
    let locked = false;
    let current: HTMLElement | null = null;

    const loop = (time: number) => {
      // Same speed at any refresh rate.
      const frames = last ? Math.min((time - last) / (1000 / 60), 4) : 1;
      const ease = 1 - Math.pow(1 - FOLLOW, frames);
      last = time;
      position.x += (mouse.x - position.x) * ease;
      position.y += (mouse.y - position.y) * ease;
      setX(position.x);
      setY(position.y);
      // Stop once caught up, so an idle pointer costs nothing.
      const moving =
        Math.abs(mouse.x - position.x) + Math.abs(mouse.y - position.y) > 0.1;
      frame = moving && !locked ? requestAnimationFrame(loop) : 0;
    };
    const follow = () => {
      if (frame || locked) return;
      last = 0;
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      follow();
    };
    // Delegated, so elements added later behave the same.
    const onOver = (event: MouseEvent) => {
      const element = (event.target as Element).closest<HTMLElement>(
        "[data-cursor]"
      );
      if (element === current) return;
      current = element;
      cursor.classList.remove("cursor-disable", "cursor-icons");
      locked = false;
      if (element?.dataset.cursor === "icons") {
        const rect = element.getBoundingClientRect();
        cursor.classList.add("cursor-icons");
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        locked = true;
        cancelAnimationFrame(frame);
        frame = 0;
        position.x = rect.left;
        position.y = rect.top;
        gsap.to(cursor, {
          x: rect.left,
          y: rect.top,
          duration: 0.1,
          overwrite: true,
        });
      } else {
        if (element?.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
        follow();
      }
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
