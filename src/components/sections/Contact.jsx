import { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  Globe2,
  MessageCircle,
  Send,
} from 'lucide-react';
import './Contact.css';

const socialLinks = [
  {
    name: 'X',
    handle: '@WeMoren',
    href: 'https://x.com/WeMoren',
    icon: '𝕏',
  },
  {
    name: 'GitHub',
    handle: '@WeMoren',
    href: 'https://github.com/WeMoren',
    Icon: Code2,
  },
  {
    name: 'Facebook',
    handle: 'Connect on Facebook',
    href: 'https://www.facebook.com/profile.php?id=61594163518397',
    Icon: Globe2,
  },
];

const projectTypes = [
  'Web Application',
  'SaaS Product',
  'Business Website',
  'Google Business Profile Management',
  'Portfolio Website',
  'Frontend Development',
  'Other / Collaboration',
];

const budgetRanges = [
  'Below ₦100,000',
  '₦100,000 – ₦300,000',
  '₦300,000 – ₦500,000',
  '₦500,000 – ₦1,000,000',
  'Above ₦1,000,000',
  'Not sure yet',
];

const Contact = () => {
  const [enquiryType, setEnquiryType] = useState('project');

  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const details = formData.get('details').trim();
    const isJobEnquiry = enquiryType === 'job';

    const message = [
      `Hello Uwem, my name is ${name}.`,
      '',
      `Enquiry: ${isJobEnquiry ? 'Job Opportunity' : 'Project Enquiry'}`,
      `Email: ${email}`,
      ...(!isJobEnquiry
        ? [
            `Project type: ${formData.get('projectType')}`,
            `Estimated budget: ${formData.get('budget') || 'Not specified'}`,
          ]
        : []),
      '',
      `${isJobEnquiry ? 'Opportunity details' : 'Project details'}:`,
      details,
    ].join('\n');

    const whatsappUrl = `https://wa.me/2349022865280?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact-heading">
          <span className="section-label">05 / GET IN TOUCH</span>
          <h2>
            Have something
            <span> in mind?</span>
          </h2>
          <p>
            Whether you're hiring, exploring a collaboration or looking
            to build a digital product, share a few details and let's start
            a conversation.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-primary">
            <div className="contact-form-heading">
              <div className="contact-whatsapp-icon">
                <MessageCircle size={26} />
              </div>
              <div>
                <span className="contact-card-label">LET'S START A CONVERSATION</span>
                <h3>Tell me what you have in mind.</h3>
                <p>
                  Fill in the details below. Your enquiry will open in WhatsApp,
                  ready for you to review and send.
                </p>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                <label className="contact-field">
                  <span>Full name <span className="contact-required">*</span></span>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </label>

                <label className="contact-field">
                  <span>Email address <span className="contact-required">*</span></span>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <fieldset className="contact-enquiry-options">
                <legend>What are you contacting me about?</legend>
                <div className="contact-enquiry-choice-grid">
                  <label className={`contact-enquiry-choice ${enquiryType === 'project' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="enquiryType"
                      value="project"
                      checked={enquiryType === 'project'}
                      onChange={() => setEnquiryType('project')}
                    />
                    <span>Project or collaboration</span>
                  </label>
                  <label className={`contact-enquiry-choice ${enquiryType === 'job' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="enquiryType"
                      value="job"
                      checked={enquiryType === 'job'}
                      onChange={() => setEnquiryType('job')}
                    />
                    <span>Job opportunity</span>
                  </label>
                </div>
              </fieldset>

              {enquiryType === 'project' && (
                <div className="contact-form-grid">
                  <label className="contact-field">
                    <span>Project type <span className="contact-required">*</span></span>
                    <select name="projectType" defaultValue="" required>
                      <option value="" disabled>Select a project type</option>
                      {projectTypes.map((type) => (
                        <option value={type} key={type}>{type}</option>
                      ))}
                    </select>
                  </label>

                  <label className="contact-field">
                    <span>Estimated budget <span className="contact-optional">(optional)</span></span>
                    <select name="budget" defaultValue="">
                      <option value="">Choose a budget range</option>
                      {budgetRanges.map((range) => (
                        <option value={range} key={range}>{range}</option>
                      ))}
                    </select>
                  </label>
                </div>
              )}

              <label className="contact-field">
                <span>
                  {enquiryType === 'job' ? 'Tell me about the opportunity' : 'Project details'}
                  {' '}<span className="contact-required">*</span>
                </span>
                <textarea
                  name="details"
                  rows="5"
                  placeholder={enquiryType === 'job'
                    ? 'Share the role, company and any relevant details...'
                    : 'What would you like to build? Share your goals, key features or timeline...'}
                  required
                />
              </label>

              <button type="submit" className="contact-whatsapp-button">
                Send enquiry via WhatsApp
                <Send size={17} />
              </button>
              <span className="contact-response-note">
                <MessageCircle size={14} />
                WhatsApp opens with your details ready to send.
              </span>
            </form>
          </div>

          <div className="contact-social">
            <span className="contact-card-label">FIND ME ONLINE</span>
            <h3>Connect with me elsewhere.</h3>
            <p>
              You can also follow my work, explore my code or connect with me
              on these platforms.
            </p>

            <div className="contact-social-links">
              {socialLinks.map(({ name, handle, href, icon, Icon }) => (
                <a
                  href={href}
                  className="contact-social-link"
                  key={name}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit my ${name} profile`}
                >
                  <span className={`contact-social-icon contact-social-icon-${name.toLowerCase()}`}>
                    {Icon ? <Icon size={21} /> : icon}
                  </span>
                  <span className="contact-social-text">
                    <strong>{name}</strong>
                    <span>{handle}</span>
                  </span>
                  <ArrowUpRight size={18} className="contact-social-arrow" />
                </a>
              ))}
            </div>

            <div className="contact-availability">
              <span className="contact-availability-dot" />
              Open to opportunities and collaborations
            </div>
          </div>
        </div>

        <div className="contact-bottom">
          <span>Have an idea? Let's make it real.</span>
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              document.querySelector('.contact-form input[name="name"]')?.focus();
            }}
          >
            Start an enquiry <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
