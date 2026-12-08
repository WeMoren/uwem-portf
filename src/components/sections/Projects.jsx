import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, Layers3, X, ZoomIn } from 'lucide-react';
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
      </div>

      {selectedImage && (
        <div
          className="project-lightbox"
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
            className="project-lightbox-content"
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
