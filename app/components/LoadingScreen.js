"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((previous) => {
        if (previous >= 100) {
          clearInterval(interval);
          return 100;
        }

        return previous + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress !== 100) return;

    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 500);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 1300);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(completeTimer);
    };
  }, [progress, onComplete]);

  return (
    <div className={`loader ${exiting ? "loader-exit" : ""}`}>

      <div className="loader-background"></div>

      <div className="loader-orb orb-one"></div>
      <div className="loader-orb orb-two"></div>

      <div className="loader-rings">
        <div className="ring ring-one"></div>
        <div className="ring ring-two"></div>
        <div className="ring ring-three"></div>
      </div>

      <div className="particles">
  {Array.from({ length: 30 }).map((_, index) => (
    <span
      key={index}
      style={{
        left: `${(index * 37 + 13) % 100}%`,
        top: `${(index * 53 + 17) % 100}%`,
        "--delay": `${index * 0.15}s`,
      }}
    ></span>
  ))}
</div>

      <div className="loader-content">

        <h1 className="loader-logo">
          ANIMATRIX<span>.</span>
        </h1>

        <p className="loader-subtitle">
          BEYOND IMAGINATION
        </p>

        <div className="loader-percentage">
          {progress}%
        </div>

        <div className="loader-bar">
          <div
            className="loader-progress"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="loader-status">
          {progress === 100
            ? "EXPERIENCE READY"
            : "INITIALIZING EXPERIENCE..."}
        </p>

      </div>
    </div>
  );
}