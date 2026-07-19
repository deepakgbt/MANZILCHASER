import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X, Briefcase } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ theme, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand Logo */}
        <a href="/" className="logo">
          <div className="logo-icon">
            <svg viewBox="0 0 100 100" className="m-logo">
              <path 
                d="M15 80 L35 25 L50 50 L65 25 L85 80 L70 80 L50 60 L30 80 Z" 
                fill="var(--primary)" 
              />
              <path 
                d="M30 80 L50 60 L70 80 Z" 
                fill="#2563eb" 
                opacity="0.3"
              />
            </svg>
          </div>
          <div className="logo-text">
            <span className="brand-name">MANZILCHASER</span>
            <span className="brand-subtitle">Job Portal</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><a href="/" className="nav-link active">Home</a></li>
          <li><a href="/jobs" className="nav-link">Jobs</a></li>
          <li><a href="/companies" className="nav-link">Companies</a></li>
          <li><a href="/about" className="nav-link">About Us</a></li>
          <li><a href="/contact" className="nav-link">Contact</a></li>
        </ul>

        {/* Action Buttons */}
        <div className="nav-actions">
          <button className="btn-post-job">Post a Job</button>
          <button className="btn-auth">Login / Register</button>
          <button 
            className="theme-toggle-btn" 
            onClick={toggleTheme} 
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Toggle & Theme button */}
        <div className="mobile-controls">
          <button 
            className="theme-toggle-btn mobile-theme" 
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button 
            className="hamburger-btn" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-drawer ${isOpen ? 'open' : ''}`}>
        <ul className="mobile-links">
          <li><a href="/" className="mobile-link active" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="/jobs" className="mobile-link" onClick={() => setIsOpen(false)}>Jobs</a></li>
          <li><a href="/companies" className="mobile-link" onClick={() => setIsOpen(false)}>Companies</a></li>
          <li><a href="/about" className="mobile-link" onClick={() => setIsOpen(false)}>About Us</a></li>
          <li><a href="/contact" className="mobile-link" onClick={() => setIsOpen(false)}>Contact</a></li>
        </ul>
        <div className="mobile-actions">
          <button className="btn-post-job w-full" onClick={() => setIsOpen(false)}>Post a Job</button>
          <button className="btn-auth w-full" onClick={() => setIsOpen(false)}>Login / Register</button>
        </div>
      </div>
    </nav>
  );
}
