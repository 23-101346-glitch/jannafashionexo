import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const navLinks = [
  { to: '/home', label: 'Home' },
  { to: '/designers', label: 'Designers' },
  { to: '/schedule', label: 'Schedule' },
  { to: '/tickets', label: 'Tickets' },
  { to: '/about', label: 'About' },
];

const socials = [
  {
    name: 'Instagram',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/>
      </svg>
    ),
  },
  {
    name: 'X / Twitter',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z"/>
      </svg>
    ),
  },
  {
    name: 'TikTok',
  
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.2 8.2 0 0 0 4.79 1.53z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8 0 12 0 12s0 4 .5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1C24 16 24 12 24 12s0-4-.5-5.8zM9.5 15.5v-7l6 3.5-6 3.5z"/>
      </svg>
    ),
  },
];

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) entry.target.classList.add('ft-show');
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <footer className="site-footer" ref={footerRef}>
      <div className="ft-inner">

        <div className="ft-brand">
          <div className="ft-logo-row">
            <div className="ft-logoo" />
            <div className="ft-logotextdi">
              <span className="ft-egy">EGYPT</span>
              <span className="ft-fw">FASHION WEEK</span>
            </div>
          </div>
          <p className="ft-tagline">
            Where vision meets tradition.<br />
            Cairo · October 2025
          </p>
        </div>

        <nav className="ft-nav">
          <span className="ft-col-label">Navigate</span>
          {navLinks.map((l) => (
            <Link key={l.to} to={l.to} className="ft-link">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ft-contact">
          <span className="ft-col-label">Contact</span>
          <a href="mailto:info@egyptfashionweek.com" className="ft-link">
            info@egyptfashionweek.com
          </a>
          <a href="tel:+20225001000" className="ft-link">
            +20 22 500 1000
          </a>
          <span className="ft-addr">
            Cairo Opera House,<br />Zamalek, Cairo
          </span>
        </div>

        <div className="ft-socials-col">
          <span className="ft-col-label">Follow</span>
          <div className="ft-socials">
            {socials.map((s, i) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="ft-social-btn"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      <div className="ft-divider" />

      <div className="ft-bottom">
        <span className="ft-copy">© 2025 Egypt Fashion Week</span>
        <div className="ft-legal">
          <Link to="/privacy" className="ft-legal-link">Privacy</Link>
          <Link to="/terms" className="ft-legal-link">Terms</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;