
import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Layers3,
  X,
  ZoomIn,
} from 'lucide-react';
import './Projects.css';

const technologies = [
  'React',
  'Vite',
  'JavaScript',
  'Node.js',
  'Express',
  'PostgreSQL',
  'REST APIs',
  'SaaS Development',
];

const projectScreenshots = [
  {
    src: '/images/projects/wws-edusuite/accountant-dashboard.png',
    alt: 'WWS-EduSuite accountant dashboard showing financial management features',
    label: 'Financial Management',
  },
  {
    src: '/images/projects/wws-edusuite/academic-analytics.png',
    alt: 'WWS-EduSuite academic analytics overview',
    label: 'Academic Analytics',
  },
  {
    src: '/images/projects/wws-edusuite/subscriptions.png',
    alt: 'WWS-EduSuite subscription management interface',
    label: 'Subscription Management',
  },
];

const additionalProjects = [
  {
    name: 'WeMoren Web Services',
    category: 'BUSINESS WEBSITE',
    description:
      'The official digital home of WeMoren Web Services, presenting the company, its web development services, software products and digital capabilities.',
    image: '/images/projects/wemoren-website.webp',
    alt: 'Full-page screenshot of the WeMoren Web Services website',
    technologies: ['Astro', 'React', 'JavaScript', 'CSS'],
    url: 'https://wemoren-website.vercel.app/',
    caseStudy: '/projects/wemoren-web-services',
  },
  {
    name: 'Rewards Hotel',
    category: 'HOSPITALITY WEBSITE',
    description:
      'A responsive hotel website concept designed to showcase hospitality offerings and give prospective guests a convenient WhatsApp enquiry experience.',
    image: '/images/projects/rewards-hotel.webp',
    alt: 'Full-page screenshot of the Rewards Hotel website',
    technologies: ['React', 'Vite', 'JavaScript', 'CSS'],
    url: 'https://rewards-hotel.vercel.app/',
    caseStudy: '/projects/rewards-hotel',
  },
  {
    name: 'Developer DNA',
    category: 'DEVELOPER TOOL',
    description:
      'An interactive developer tool that uses GitHub data to explore developer profiles and repositories, bringing useful profile insights into one interface.',
    image: '/images/projects/developer-dna.webp',
    alt: 'Full-page screenshot of the Developer DNA application',
    technologies: ['React', 'JavaScript', 'GitHub API', 'CSS'],
    url: 'https://developer-dna-tau.vercel.app/',
    caseStudy: '/projects/developer-dna',
  },
    {
    name: 'DeadLink Rescue',
    category: 'DEVELOPER TOOL',
    description:
      'A full-stack website link monitoring tool that scans public websites, detects broken links, identifies affected pages and generates downloadable reports, with security-focused URL validation.',
    image: '/images/projects/deadlink-rescue.webp',
    alt: 'Full-page screenshot of the DeadLink Rescue application',
    technologies: ['React', 'Node.js', 'Express', 'REST API', 'Cheerio'],
    url: 'https://deadlink-rescue.vercel.app/',
    caseStudy: '/projects/deadlink-rescue',
  },
];

const Projects = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage]);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <span className="section-label">03 / SELECTED WORK</span>
          <h2>
            Products built
            <span> to make an impact.</span>
          </h2>
          <p>
            A look at the applications and digital products I've worked
            on, the technologies behind them and the thinking that
            brings them together.
          </p>
        </div>

        {/* Featured SaaS project */}
        <article className="featured-project">
          <div className="featured-project-top">
            <div className="featured-project-intro">
              <span className="featured-project-category">
                <Layers3 size={15} />
                FEATURED SAAS PRODUCT
              </span>
              <h3>WWS-EduSuite</h3>
              <p className="featured-project-tagline">
                A full-stack school management SaaS application for academic
                administration, student records and school financial operations.
              </p>
            </div>

            <span className="project-status">
              Not publicly deployed
            </span>
          </div>

          <p className="featured-project-description">
            WWS-EduSuite is a multi-tenant school management SaaS application
            designed to help schools manage academic administration, student
            records, examination results, performance analytics and financial
            operations through one connected platform.
          </p>

          <button
            type="button"
            className="featured-project-image project-image-button"
            onClick={() =>
              setSelectedImage({
                src: '/images/projects/wws-edusuite/dashboard.png',
                alt: 'WWS-EduSuite school management dashboard',
                label: 'Main Dashboard',
              })
            }
            aria-label="View full-size main dashboard screenshot"
          >
            <img
              src="/images/projects/wws-edusuite/dashboard.png"
              alt="WWS-EduSuite school management dashboard"
              loading="lazy"
            />
            <span className="project-image-caption">
              Main Dashboard <ZoomIn size={15} />
            </span>
          </button>

          <div className="project-gallery">
            {projectScreenshots.map(({ src, alt, label }) => (
              <figure className="project-gallery-item" key={src}>
                <button
                  type="button"
                  className="project-gallery-image project-image-button"
                  onClick={() => setSelectedImage({ src, alt, label })}
                  aria-label={`View full-size ${label} screenshot`}
                >
                  <img src={src} alt={alt} loading="lazy" />
                  <span className="project-gallery-zoom">
                    <ZoomIn size={20} />
                  </span>
                </button>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>

          <div className="featured-project-details">
            <div className="project-overview">
              <h4>
                <Code2 size={17} />
                What I built
              </h4>
              <p>
                A multi-tenant SaaS application with role-based workflows
                for school administrators, principals, exam officers,
                accountants and other school personnel. I built the
                frontend interfaces, backend services, REST APIs,
                PostgreSQL data layer and subscription management
                workflows that support the platform's business model.
              </p>
            </div>

            <div className="project-technologies">
              <h4>Technologies used</h4>
              <div className="project-tags">
                {technologies.map((technology) => (
                  <span className="project-tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="featured-project-footer">
            <span>Full-stack web application development</span>
            <div className="featured-project-links">
              <a href="/projects/wws-edusuite" className="project-contact-link">
                View case study <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="project-contact-link">
                Discuss a project <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </article>

        {/* Additional selected projects */}
        <div className="additional-projects-heading">
          <span className="section-label">MORE SELECTED PROJECTS</span>
          <h3>More things I've built.</h3>
          <p>
            Different challenges, different industries, and practical
            applications of modern web technologies.
          </p>
        </div>

        <div className="additional-projects-grid">
          {additionalProjects.map((project) => (
            <article className="additional-project-card" key={project.name}>
              <button
                type="button"
                className="additional-project-image project-image-button"
                onClick={() =>
                  setSelectedImage({
                    src: project.image,
                    alt: project.alt,
                    label: project.name,
                    fullPage: true,
                  })
                }
                aria-label={`View full-page ${project.name} screenshot`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                />
                <span className="additional-project-zoom">
                  <ZoomIn size={20} />
                  View full page
                </span>
              </button>

              <div className="additional-project-content">
                <span className="additional-project-category">
                  {project.category}
                </span>

                <h4>{project.name}</h4>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
                    <span className="project-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="additional-project-links">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-contact-link"
                  >
                    Live website <ArrowUpRight size={17} />
                  </a>

                  <a
                    href={project.caseStudy}
                    className="project-contact-link"
                  >
                    Case study <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className={`project-lightbox${selectedImage.fullPage ? ' project-lightbox-full-page' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.label}
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            className="project-lightbox-close"
            onClick={() => setSelectedImage(null)}
            aria-label="Close image preview"
          >
            <X size={24} />
          </button>

          <div
            className={`project-lightbox-content${selectedImage.fullPage ? ' full-page' : ''}`}
            onClick={(event) => event.stopPropagation()}
          >
            <img src={selectedImage.src} alt={selectedImage.alt} />
            <p>{selectedImage.label}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
