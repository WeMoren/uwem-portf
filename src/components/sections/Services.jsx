import {
  Code2,
  Layers3,
  Globe2,
  Store,
  Workflow,
  MonitorSmartphone,
} from 'lucide-react';
import './Services.css';

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Full-Stack Web Application Development',
    description:
      'Building complete web applications that connect intuitive user experiences with reliable backend systems and structured data.',
    features: [
      'Frontend application development',
      'Backend services and REST APIs',
      'Database design and integration',
      'Authentication and role-based access',
    ],
  },
  {
    number: '02',
    icon: Layers3,
    title: 'SaaS Product Development',
    description:
      'Developing subscription-based software products that help businesses deliver services, manage operations and grow through technology.',
    features: [
      'SaaS platform development',
      'Subscription and account workflows',
      'Multi-role dashboards',
      'Business process automation',
    ],
  },
  {
    number: '03',
    icon: Globe2,
    title: 'Modern Website Development',
    description:
      'Creating responsive, accessible and performance-focused websites that communicate your brand and give visitors a great experience.',
    features: [
      'Business and corporate websites',
      'Portfolio and personal websites',
      'Responsive interface development',
      'SEO-friendly website structure',
    ],
  },
  {
    number: '04',
    icon: Store,
    title: 'Google Business Profile Management',
    description:
      'Helping businesses establish and manage a professional presence on Google Search and Maps, with or without a website.',
    features: [
      'Google Business Profile setup and claiming',
      'Business information and category optimisation',
      'Photos, services and opening hours updates',
      'Verification and customer review guidance',
    ],
  },
];

const Services = () => {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="services-heading">
          <span className="section-label">04 / WHAT I DO</span>
          <h2>
            Turning ideas into
            <span> digital products.</span>
          </h2>
          <p>
            From complete web applications to modern websites and business
            visibility solutions, I help businesses solve problems and grow
            through technology.
          </p>
        </div>

        <div className="services-grid">
          {services.map(({ number, icon: Icon, title, description, features }) => (
            <article className="service-card" key={number}>
              <div className="service-card-top">
                <span className="service-number">{number}</span>
                <div className="service-icon">
                  <Icon size={25} strokeWidth={1.7} />
                </div>
              </div>

              <h3>{title}</h3>
              <p className="service-description">{description}</p>

              <ul className="service-features">
                {features.map((feature) => (
                  <li key={feature}>
                    <span className="service-feature-dot" />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="services-footer">
          <div className="services-footer-icon">
            <MonitorSmartphone size={22} />
          </div>
          <div>
            <h3>Have a product idea in mind?</h3>
            <p>
              Let's discuss how we can turn it into a working digital
              experience.
            </p>
          </div>
          <a href="#contact" className="services-contact-link">
            Let's talk <Workflow size={17} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
