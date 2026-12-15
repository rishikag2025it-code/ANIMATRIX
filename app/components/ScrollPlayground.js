"use client";

import { useEffect, useRef, useState } from "react";

const experiments = [
  {
    number: "01",
    title: "MORPHING ORB",
    description: "Watch geometry transform through continuous motion.",
    type: "morph",
  },
  {
    number: "02",
    title: "NEON DIMENSION",
    description: "Explore rotating rings and futuristic energy fields.",
    type: "rings",
  },
  {
    number: "03",
    title: "PARTICLE UNIVERSE",
    description: "A collection of particles floating through space.",
    type: "particles",
  },
];

export default function ScrollPlayground() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`scroll-playground ${visible ? "playground-visible" : ""}`}
      id="scroll-playground"
      ref={sectionRef}
    >
      <div className="container">

        {/* HEADING */}
        <div className="playground-heading reveal-item">
          <p className="section-label">
            EXPERIMENT WITH MOTION
          </p>

          <h2 className="section-title">
            SCROLL <span className="gradient-text">PLAYGROUND</span>
          </h2>

          <p className="section-description">
            Discover a world of movement, geometry and interactive
            digital experiments.
          </p>
        </div>

        {/* EXPERIMENT CARDS */}
        <div className="experiment-grid">

          {experiments.map((experiment, index) => (
            <div
              className="experiment-card reveal-item"
              key={experiment.number}
              style={{ "--delay": `${index * 0.2}s` }}
            >

              <span className="experiment-number">
                EXPERIMENT / {experiment.number}
              </span>

              {/* MORPHING ORB */}
              {experiment.type === "morph" && (
                <div className="experiment-visual">
                  <div className="morph-orb"></div>
                </div>
              )}

              {/* NEON RINGS */}
              {experiment.type === "rings" && (
                <div className="experiment-visual">
                  <div className="neon-rings">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}

              {/* PARTICLES */}
              {experiment.type === "particles" && (
                <div className="experiment-visual particle-scene">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span
                      key={i}
                      className="universe-particle"
                      style={{
                        "--x": `${(i * 37 + 13) % 100}%`,
                        "--y": `${(i * 53 + 17) % 100}%`,
                        "--delay": `${(i % 8) * 0.3}s`,
                      }}
                    ></span>
                  ))}
                  <div className="particle-core"></div>
                </div>
              )}

              <h3>{experiment.title}</h3>

              <p className="experiment-description">
                {experiment.description}
              </p>

              <span className="experiment-arrow">↗</span>

            </div>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="playground-bottom reveal-item">
          <span>SCROLL TO DISCOVER</span>
          <div className="playground-line"></div>
          <span>ENDLESS POSSIBILITIES</span>
        </div>

      </div>
    </section>
  );
}