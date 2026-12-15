"use client";

export default function ThreeDWorld() {
  return (
    <section className="three-d-world" id="3d-world">
      <div className="container">

        {/* SECTION HEADING */}
        <div className="three-d-heading">
          <p className="section-label">
            ENTER ANOTHER DIMENSION
          </p>

          <h2 className="section-title">
            THE <span className="gradient-text">3D WORLD</span>
          </h2>

          <p className="section-description">
            Explore a universe of motion, depth and futuristic visuals.
          </p>
        </div>

        {/* 3D OBJECT CARDS */}
        <div className="three-d-grid">

          {/* SPHERE */}
          <div className="three-d-card">
            <div className="scene">
              <div className="sphere"></div>
            </div>

            <h3>ENERGY SPHERE</h3>
            <p>Floating dimensional energy</p>
          </div>

          {/* CUBE */}
          <div className="three-d-card">
            <div className="scene">
              <div className="cube">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>

            <h3>ROTATING CUBE</h3>
            <p>Geometric 3D motion</p>
          </div>

          {/* ORBIT */}
          <div className="three-d-card">
            <div className="scene">
              <div className="orbit">
                <div className="orbit-ball"></div>
              </div>
            </div>

            <h3>NEON ORBIT</h3>
            <p>Continuous orbital movement</p>
          </div>

        </div>
      </div>
    </section>
  );
}