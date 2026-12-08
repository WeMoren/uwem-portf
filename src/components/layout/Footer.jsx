import {
  ArrowUp,
  ArrowUpRight,
  MessageCircle,
  Globe2,
  Code2,
} from 'lucide-react';
import './Footer.css';

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const whatsappMessage = encodeURIComponent(
  "Hello Uwem, I visited your portfolio and would like to discuss a potential project or opportunity with you."
);

const whatsappUrl = `https://wa.me/2349022865280?text=${whatsappMessage}`;

const Footer = ({ isProjectPage = false }) => {
  const currentYear = new Date().getFullYear();
  const getHref = (href) => isProjectPage ? `/${href}` : href;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <a href={getHref('#home')} className="footer-wordmark">
              Uwem<span>.</span>
            </a>

            <p className="footer-role">
              Full-Stack Web Application Developer
            </p>

            <p className="footer-slogan">
              Every line of code I write brings me closer to building
              something impactful.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Explore</h3>
            <nav aria-label="Footer navigation">
              {navigation.map(({ label, href }) => (
                <a href={getHref(href)} key={label}>
                  {label}
                  <ArrowUpRight size={13} />
                </a>
              ))}
            </nav>
          </div>

          <div className="footer-connect">
            <h3>Let's connect</h3>
            <p>
              Have an opportunity or an idea for a digital product?
              Let's start a conversation.
            </p>

            <a
              href={whatsappUrl}
              className="footer-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={17} />
              Connect on WhatsApp
              <ArrowUpRight size={15} />
            </a>

            <div className="footer-socials">
              <a
                href="https://x.com/WeMoren"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Uwem on X"
              >
                𝕏
              </a>
              <a
                href="https://github.com/WeMoren"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Uwem on GitHub"
              >
                <Code2 size={18} />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61594163518397"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Uwem on Facebook"
              >
                <Globe2 size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Uwem Umoren. All rights reserved.</p>

          <p className="footer-built">
            Designed & built with care <span>·</span> Astro & React
          </p>

          <a href={getHref('#home')} className="footer-back-top">
            {isProjectPage ? 'Back to home' : 'Back to top'}
            <ArrowUp size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
