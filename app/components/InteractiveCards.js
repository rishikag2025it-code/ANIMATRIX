"use client";

import { useState } from "react";

const experiences = [
  {
    number: "01",
    title: "GRAVITY MODE",
    description: "Move your cursor and play with digital gravity.",
    type: "gravity",
    button: "PLAY WITH GRAVITY",
  },
  {
    number: "02",
    title: "GLITCH MODE",
    description: "Enter a world of distortion and digital chaos.",
    type: "glitch",
    button: "ACTIVATE GLITCH",
  },
  {
    number: "03",
    title: "ENERGY MODE",
    description: "Release a burst of futuristic digital energy.",
    type: "energy",
    button: "RELEASE ENERGY",
  },
];

export default function InteractiveCards() {
  const [active, setActive] = useState(null);
  const [energyCount, setEnergyCount] = useState(0);

  const handleEnergy = () => {
    setActive(active === "energy" ? null : "energy");
    setEnergyCount((count) => count + 1);
  };

  return (
    <section className="interactive-cards" id="gallery">
      <div className="container">

        {/* HEADING */}
        <div className="interactive-heading">
          <p className="section-label">DESIGNED TO INTERACT</p>

          <h2 className="section-title">
            INTERACTIVE{" "}
            <span className="gradient-text">EXPERIENCES</span>
          </h2>

          <p className="section-description">
            Don't just watch the animations. Play with them.
            Explore a digital playground where every interaction
            creates something extraordinary.
          </p>
        </div>

        {/* INTERACTIVE CARDS */}
        <div className="interactive-grid">

          {experiences.map((item) => (
            <div
              key={item.number}
              className={`interactive-card ${active === item.type ? "card-active" : ""}`}
            >
              <div className="card-inner">

                <span className="card-number">
                  EXPERIMENT / {item.number}
                </span>

                {/* GRAVITY VISUAL */}
                {item.type === "gravity" && (
                  <div className="fun-visual gravity-visual">
                    <div className="gravity-orbit">
                      <div className="gravity-ball"></div>
                    </div>
                    <span className="gravity-dot dot-one"></span>
                    <span className="gravity-dot dot-two"></span>
                    <span className="gravity-dot dot-three"></span>
                  </div>
                )}

                {/* GLITCH VISUAL */}
                {item.type === "glitch" && (
                  <div className="fun-visual glitch-visual">
                    <div className="glitch-text" data-text="ERROR">
                      ERROR
                    </div>
                    <div className="glitch-lines"></div>
                  </div>
                )}

                {/* ENERGY VISUAL */}
                {item.type === "energy" && (
                  <div className="fun-visual energy-visual">
                    <div className="energy-ring"></div>
                    <div className="energy-orb"></div>
                    <div className="energy-ring energy-ring-two"></div>
                    <div className="energy-ring energy-ring-three"></div>
                  </div>
                )}

                <h3>{item.title}</h3>

                <p className="experiment-description">
                  {item.description}
                </p>

                {/* ACTION BUTTON */}
                <button
                  className="experiment-button"
                  onClick={() => {
                    if (item.type === "energy") {
                      handleEnergy();
                    } else {
                      setActive(active === item.type ? null : item.type);
                    }
                  }}
                >
                  {active === item.type ? "DEACTIVATE" : item.button}
                  <span> ↗</span>
                </button>

                {item.type === "energy" && (
                  <span className="energy-counter">
                    ENERGY RELEASED: {energyCount}
                  </span>
                )}

              </div>
            </div>
          ))}

        </div>

        {/* BOTTOM MESSAGE */}
        <div className="interactive-bottom">
          <span className="interactive-status-dot"></span>
          <p>YOUR CURIOSITY IS THE ONLY LIMIT</p>
          <span className="interactive-status-dot"></span>
        </div>

      </div>
    </section>
  );
}