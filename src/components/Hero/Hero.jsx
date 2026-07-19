import React from 'react';
import { Briefcase, Building, GraduationCap, CheckCircle2, ChevronRight, Laptop } from 'lucide-react';
import Search from '../Search/Search';
import heroImage from '../../assets/images/hero/hero.png';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="container hero-container">

        {/* Left Side: Copywriting & Stats & Search */}
        <div className="hero-content">
          <div className="dream-badge">
            Find Your Dream Job Today 🚀
          </div>

          <h1 className="hero-title">
            Find Opportunities.<br />
            <span className="gradient-text">Build Your Future.</span>
          </h1>

          <p className="hero-description">
            Explore top job opportunities from leading companies and take the next step in your career journey.
          </p>

          <div className="hero-search-wrapper">
            <Search />
          </div>

          {/* Quick Statistics */}
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-icon-wrapper blue">
                <Briefcase size={22} />
              </div>
              <div className="stat-details">
                <span className="stat-number">200+</span>
                <span className="stat-label">Active Jobs</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon-wrapper indigo">
                <Building size={22} />
              </div>
              <div className="stat-details">
                <span className="stat-number">50+</span>
                <span className="stat-label">Companies</span>
              </div>
            </div>

            <div className="stat-item">
              <div className="stat-icon-wrapper green">
                <GraduationCap size={22} />
              </div>
              <div className="stat-details">
                <span className="stat-number">500+</span>
                <span className="stat-label">Placements</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Rich Illustration & Overlays */}
        <div className="hero-graphics">
          <div className="graphics-relative-container">
            {/* Background Grid Pattern */}
            <div className="dot-pattern top-left"></div>
            <div className="dot-pattern bottom-right"></div>

            {/* Main Character Illustration */}
            <div className="illustration-wrapper">
              <img
                src={heroImage}
                alt="ManzilChaser Job Portal - Finding your dream job"
                className="hero-illustration-img"
              />
            </div>

            {/* Floating Job Opportunities Card */}
            <div className="floating-jobs-card">
              <div className="floating-card-header">
                <h3>Job Opportunities</h3>
              </div>
              <div className="floating-job-list">
                <div className="floating-job-item">
                  <div className="job-avatar-wrapper blue">
                    <Laptop size={14} />
                  </div>
                  <div className="job-meta">
                    <span className="job-title-sm">Frontend Developer Intern</span>
                    <span className="job-company-sm">ManzilChaser • Bhubaneswar</span>
                  </div>
                </div>

                <div className="floating-job-item">
                  <div className="job-avatar-wrapper orange">
                    <Laptop size={14} />
                  </div>
                  <div className="job-meta">
                    <span className="job-title-sm">Full Stack Developer Intern</span>
                    <span className="job-company-sm">ManzilChaser • Bhubaneswar</span>
                  </div>
                </div>

                <div className="floating-job-item">
                  <div className="job-avatar-wrapper green">
                    <Laptop size={14} />
                  </div>
                  <div className="job-meta">
                    <span className="job-title-sm">UI/UX Design Intern</span>
                    <span className="job-company-sm">ManzilChaser • Bhubaneswar</span>
                  </div>
                </div>
              </div>
              <button className="btn-view-all-jobs">
                View All Jobs
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
