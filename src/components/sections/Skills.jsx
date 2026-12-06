import {
  Code2,
  Database,
  Wrench,
} from 'lucide-react';
import './Skills.css';

const skillGroups = [
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Astro'],
  },
  {
    icon: Database,
    title: 'Backend & Databases',
    description: 'Building application logic, APIs and data-driven systems.',
    skills: ['Node.js', 'Express', 'PostgreSQL', 'SQL', 'REST APIs'],
  },
  {
    icon: Wrench,
    title: 'Tools & Workflow',
    description: 'Tools that support development and collaboration.',
    skills: ['Git', 'GitHub', 'Postman', 'Vite', 'Figma'],
  },
];

const Skills = () => {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="skills-heading">
          <span className="section-label">02 / TECHNICAL SKILLS</span>
          <h2>
            The tools behind
            <span> the products I build.</span>
          </h2>
          <p>
            A practical mix of technologies and tools I use to build,
            connect and deliver modern web applications.
          </p>
        </div>

        <div className="skills-grid">
          {skillGroups.map(({ icon: Icon, title, description, skills }) => (
            <article className="skill-card" key={title}>
              <div className="skill-card-icon">
                <Icon size={23} />
              </div>

              <h3>{title}</h3>
              <p className="skill-card-description">{description}</p>

              <div className="skill-tags">
                {skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
