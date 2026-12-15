"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    const moveCursor = (event) => {
      const { clientX, clientY } = event;

      dot.style.left = `${clientX}px`;
      dot.style.top = `${clientY}px`;

      ring.style.left = `${clientX}px`;
      ring.style.top = `${clientY}px`;
    };

    const handleHover = (event) => {
      const target = event.target.closest(
        "a, button, input, textarea, .model-card"
      );

      ring.classList.toggle("cursor-hover", !!target);
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseover", handleHover);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot"></div>
      <div ref={ringRef} className="cursor-ring"></div>
    </>
  );
}