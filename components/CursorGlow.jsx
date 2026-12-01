"use client";
import { useEffect, useRef } from "react";
import styles from "./CursorGlow.module.css";

export default function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = null;
    let x = 0, y = 0;
    function move(event) {
      if (!media.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (frame !== null) return;
      frame = requestAnimationFrame(() => {
        glowRef.current?.style.setProperty("--cursor-x", `${x}px`);
        glowRef.current?.style.setProperty("--cursor-y", `${y}px`);
        frame = null;
      });
    }
    window.addEventListener("mousemove", move, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={glowRef} className={styles.glow} aria-hidden="true" />;
}
