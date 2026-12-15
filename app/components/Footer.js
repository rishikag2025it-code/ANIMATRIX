"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer" id="contact">

      {/* BACKGROUND GLOW */}
      <div className="footer-glow"></div>

      {/* MOVING MARQUEE */}
      <div className="footer-marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index}>
              BEYOND IMAGINATION ✦ CREATE WITHOUT LIMITS ✦
            </span>
          ))}
        </div>
      </div>

      <div className="container">

        {/* MAIN FOOTER CONTENT */}
        <div className="footer-content">

          {/* BRAND */}
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              ANI<span>MATRIX</span><i>.</i>
            </a>

            <p>
              Beyond Imagination. Beyond Animation.
              <br />
              Creating extraordinary digital experiences
              through motion, technology and creativity.
            </p>

            <div className="footer-status">
              <span className="status-dot"></span>
              CREATIVITY IN MOTION
            </div>
          </div>

          {/* NAVIGATION */}
          <div className="footer-column">
            <h3>EXPLORE</h3>

            <a href="#home">Home</a>
            <a href="#animations">Text Playground</a>
            <a href="#3d-world">3D World</a>
            <a href="#gallery">Interactive Experiences</a>
            <a href="#scroll-playground">Scroll Playground</a>
          </div>

          {/* DISCOVER */}
          <div className="footer-column">
            <h3>DISCOVER</h3>

            <a href="#scroll-playground">Experiments</a>
            <a href="#3d-world">3D Experiments</a>
            <a href="#gallery">Creative Motion</a>
            <a href="#contact">Contact</a>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>LET'S CONNECT</h3>

            <p>
              Have an idea? Let's turn it into
              something extraordinary.
            </p>

            <a href="mailto:hello@animatrix.com" className="footer-contact-button">
              GET IN TOUCH <span>↗</span>
            </a>
          </div>

        </div>

        {/* FOOTER DIVIDER */}
        <div className="footer-divider"></div>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">

          <p>
            © {currentYear} ANIMATRIX. ALL RIGHTS RESERVED.
          </p>

          <p className="footer-made">
            DESIGNED WITH <span>♥</span> AND CREATIVITY
          </p>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            ↑
          </button>

        </div>

      </div>
    </footer>
  );
}