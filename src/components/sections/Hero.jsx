import { ArrowDown, ArrowUpRight, Code2, Database, Globe } from 'lucide-react';
import './Hero.css';

const expertise = [
  { icon: Code2, label: 'Frontend Development' },
  { icon: Database, label: 'Backend & APIs' },
  { icon: Globe, label: 'Website Development' },
];

const Hero = () => {
  return (
    <section className="hero section" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            FULL-STACK WEB APPLICATION DEVELOPER
          </span>

          <h1>
            Building digital products
            <span> that solve real problems.</span>
          </h1>

          <p className="hero-description">
            I'm <strong>Uwem Umoren</strong>, a Nigeria-based Full-Stack Web
            Application Developer building modern web applications, SaaS
            products and responsive websites. I work across frontend
            development with JavaScript and React, and backend development
            with Node.js, Express, REST APIs and PostgreSQL to create
            functional digital products.
        </p>

          <p className="hero-slogan">
            "Every line of code I write brings me closer to building
            something impactful."
          </p>

          <div className="hero-actions">
            <a className="hero-primary-button" href="#projects">
              Explore My Work <ArrowUpRight size={18} />
            </a>
            <a className="hero-secondary-button" href="#contact">
              Let's Connect
            </a>
          </div>

          <div className="hero-expertise">
            {expertise.map(({ icon: Icon, label }) => (
              <div className="hero-expertise-item" key={label}>
                <Icon size={17} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-portrait-glow" />
          <div className="hero-visual-decoration hero-decoration-one" />
          <div className="hero-visual-decoration hero-decoration-two" />

          <div className="hero-portrait-frame">
            <img
              className="hero-portrait"
              src="/images/profile.png"
              alt="Uwem Umoren, Full-Stack Web Application Developer"
              fetchPriority="high"
            />
          </div>

          <div className="hero-portrait-caption">
            <span className="hero-portrait-caption-dot" />
            <span>DESIGNING. BUILDING. SOLVING.</span>
          </div>
        </div>

        <a className="hero-scroll" href="#about">
          <ArrowDown size={15} />
          <span>SCROLL TO EXPLORE</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
