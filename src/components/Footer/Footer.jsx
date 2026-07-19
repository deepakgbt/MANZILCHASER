import React from 'react';
import { Mail } from 'lucide-react';
import './Footer.css';

// Custom inline SVG icons to ensure cross-version compatibility
const GithubIcon = ({ size = 18, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const LinkedinIcon = ({ size = 18, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const TwitterIcon = ({ size = 18, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
  </svg>
);

const InstagramIcon = ({ size = 18, ...props }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    stroke="currentColor" 
    strokeWidth="2" 
    fill="none" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Newsletter subscription');
  };

  return (
    <footer className="footer-section">
      <div className="container">
        
        {/* Top footer: Columns grid */}
        <div className="footer-grid">
          
          {/* Brand Col */}
          <div className="footer-brand-col">
            <a href="/" className="logo footer-logo">
              <div className="logo-icon">
                <svg viewBox="0 0 100 100" className="m-logo">
                  <path 
                    d="M15 80 L35 25 L50 50 L65 25 L85 80 L70 80 L50 60 L30 80 Z" 
                    fill="var(--primary)" 
                  />
                </svg>
              </div>
              <div className="logo-text">
                <span className="brand-name">MANZILCHASER</span>
                <span className="brand-subtitle">Job Portal</span>
              </div>
            </a>
            <p className="footer-desc">
              Your ultimate destination for finding your dream jobs and building an impactful career path with leading industry innovators.
            </p>
          </div>

          {/* Links Cols */}
          <div className="footer-links-col">
            <h4 className="footer-heading">For Candidates</h4>
            <ul className="footer-links-list">
              <li><a href="/jobs">Search Jobs</a></li>
              <li><a href="/categories">Browse Categories</a></li>
              <li><a href="/internships">Internships</a></li>
              <li><a href="/saved-jobs">Saved Jobs</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">For Employers</h4>
            <ul className="footer-links-list">
              <li><a href="/post-job">Post a Job</a></li>
              <li><a href="/talent">Browse Candidates</a></li>
              <li><a href="/pricing">Pricing Plans</a></li>
              <li><a href="/enterprise">Enterprise Solutions</a></li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links-list">
              <li><a href="/about">About Us</a></li>
              <li><a href="/careers">Careers</a></li>
              <li><a href="/blog">Our Blog</a></li>
              <li><a href="/contact">Contact Support</a></li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="footer-newsletter-col">
            <h4 className="footer-heading">Stay Updated</h4>
            <p className="newsletter-text">Subscribe to our weekly job alerts newsletter.</p>
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <div className="newsletter-input-wrapper">
                <Mail size={18} className="newsletter-icon" />
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input" 
                  required
                />
              </div>
              <button type="submit" className="btn-subscribe">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom footer: copyright & socials */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © {new Date().getFullYear()} ManzilChaser. All rights reserved.
          </p>
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Github">
              <GithubIcon size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Twitter">
              <TwitterIcon size={18} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="Instagram">
              <InstagramIcon size={18} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
