import { ArrowUpRight, Code2, Database, Layers3 } from 'lucide-react';
import './About.css';

const highlights = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'Building responsive, accessible and intuitive user interfaces.',
  },
  {
    icon: Database,
    title: 'Backend Development',
    description: 'Developing APIs, database structures and reliable server-side systems.',
  },
  {
    icon: Layers3,
    title: 'End-to-End Solutions',
    description: 'Connecting every layer to deliver complete, functional applications.',
  },
];

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-heading">
          <span className="section-label">01 / ABOUT ME</span>
          <h2>
            More than writing code.
            <span> Building digital products.</span>
          </h2>
        </div>

        <div className="about-content">
          <div className="about-copy">
            <p className="about-intro">
              I'm a Full-Stack Web Application Developer who enjoys turning
              ideas into useful, well-built digital experiences.
            </p>

            <p>
              My work spans both frontend and backend development. I build
              interfaces that are intuitive and responsive, alongside the
              server-side logic, APIs and databases that power them.
            </p>

            <p>
              I approach development with the bigger picture in mind —
              understanding the problem, choosing practical technologies and
              bringing the different parts of an application together.
            </p>

            <a href="#contact" className="about-link">
              Let's work together <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="about-highlights">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <article className="about-highlight" key={title}>
                <div className="about-highlight-icon">
                  <Icon size={22} />
                </div>

                <div className="about-highlight-content">
                  <span className="about-highlight-number">
                    0{index + 1}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
