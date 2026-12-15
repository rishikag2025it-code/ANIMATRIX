"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMouse({
        x: (event.clientX / window.innerWidth - 0.5) * 30,
        y: (event.clientY / window.innerHeight - 0.5) * 30,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="hero" id="home">

      {/* ANIMATED BACKGROUND */}
      <div className="hero-glow"></div>

      {/* FLOATING 3D SHAPES */}
      <div
        className="hero-shape shape-one"
        style={{
          transform: `translate(${mouse.x}px, ${mouse.y}px)`,
        }}
      ></div>

      <div
        className="hero-shape shape-two"
        style={{
          transform: `translate(${-mouse.x}px, ${-mouse.y}px)`,
        }}
      ></div>

      <div className="hero-shape shape-three"></div>

      {/* HERO CONTENT */}
      <div className="hero-content">

        <p className="hero-label">
          ✦ THE FUTURE OF DIGITAL EXPERIENCES ✦
        </p>

        <h1 className="hero-title">
          BEYOND
          <span className="gradient-text"> IMAGINATION</span>
        </h1>

        <p className="hero-description">
          Enter a world where creativity meets technology.
          Discover immersive animations, interactive visuals
          and extraordinary digital experiences.
        </p>

        <div className="hero-buttons">

          <a href="#animations" className="hero-primary">
            Explore Experience ↗
          </a>

          <a href="#3d-world" className="hero-secondary">
            Discover 3D World
          </a>

        </div>

      </div>

      {/* SCROLL INDICATOR */}
      <div className="scroll-indicator">
        <span></span>
        SCROLL TO EXPLORE
      </div>

    </section>
  );
}