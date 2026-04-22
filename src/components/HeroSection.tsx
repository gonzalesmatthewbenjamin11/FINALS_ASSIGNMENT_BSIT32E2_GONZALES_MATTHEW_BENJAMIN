import { Link } from "react-router-dom";

export function HeroSection() {
  return (
    <section className="hero-card">
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Welcome</span>
          <h1>Hi, I&apos;m Matthew Benjamin Gonzales.</h1>
          <p>
            This site shares a little about me, the kind of work I enjoy, and a
            simple way to get in touch. I kept the design clean and easy to
            explore so every page feels straightforward to use.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/about">
              Read My Story
            </Link>
            <Link className="button button-secondary" to="/contact">
              Send a Message
            </Link>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-orbs">
            <div className="orb" />
            <div className="orb" />
            <div className="orb" />
          </div>
        </div>
      </div>
    </section>
  );
}
