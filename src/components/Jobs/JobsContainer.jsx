import React from 'react';
import { MapPin, Code, Palette, ShieldCheck, Star, Heart, Award, DollarSign } from 'lucide-react';
import './JobsContainer.css';

const jobsData = [
  {
    id: 1,
    title: 'Frontend Developer Intern',
    company: 'ManzilChaser',
    location: 'Bhubaneswar',
    salary: '$30k - $45k / yr',
    type: 'Internship',
    posted: '2 days ago',
    logoType: 'brand',
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern',
    company: 'ManzilChaser',
    location: 'Bhubaneswar',
    salary: '$40k - $55k / yr',
    type: 'Internship',
    posted: '2 days ago',
    logoType: 'code',
  },
  {
    id: 3,
    title: 'UI/UX Design Intern',
    company: 'ManzilChaser',
    location: 'Bhubaneswar',
    salary: '$30k - $40k / yr',
    type: 'Internship',
    posted: '3 days ago',
    logoType: 'design',
  },
];

const whyJoinData = [
  {
    id: 1,
    title: 'Work on real-world projects',
    desc: 'Gain hands-on experience',
  },
  {
    id: 2,
    title: 'Learn from industry experts',
    desc: 'Grow your skills',
  },
  {
    id: 3,
    title: 'Flexible & remote friendly',
    desc: 'Work from anywhere',
  },
  {
    id: 4,
    title: 'PPO opportunities',
    desc: 'Top performers get PPO',
  },
];

export default function JobsContainer() {
  return (
    <section className="jobs-section">
      <div className="container">
        <h2 className="section-title jobs-header-title">Latest Job Openings</h2>
        
        {/* CSS Grid Parent */}
        <div className="jobs-grid">
          
          {/* Job Cards */}
          {jobsData.map((job) => (
            <div key={job.id} className="job-card">
              
              {/* Flexbox card content */}
              <div className="job-card-content">
                <div className="job-card-top">
                  <div className={`job-logo ${job.logoType}`}>
                    {job.logoType === 'brand' && (
                      <svg viewBox="0 0 100 100" className="m-logo-inner">
                        <path d="M15 80 L35 25 L50 50 L65 25 L85 80 L70 80 L50 60 L30 80 Z" fill="#ffffff" />
                      </svg>
                    )}
                    {job.logoType === 'code' && <Code size={22} />}
                    {job.logoType === 'design' && <Palette size={22} />}
                  </div>
                  <div className="job-title-company-wrapper">
                    <h3 className="job-title">{job.title}</h3>
                    <span className="job-company">{job.company}</span>
                  </div>
                </div>

                <div className="job-card-middle">
                  <span className="job-location">
                    <MapPin size={14} className="meta-icon" /> {job.location}
                  </span>
                  <span className="job-salary">
                    <DollarSign size={14} className="meta-icon" /> {job.salary}
                  </span>
                  <span className="job-type-badge">{job.type}</span>
                </div>

                <div className="job-card-posted">
                  <span className="job-posted-time">{job.posted}</span>
                </div>
              </div>

              {/* Anchored Apply Now Button */}
              <button className="btn-apply">
                Apply Now
              </button>

            </div>
          ))}

          {/* Why Join Us Card */}
          <div className="why-join-card">
            <div className="why-join-card-content">
              <h3 className="why-join-title">Why Join ManzilChaser?</h3>
              
              <div className="why-join-list">
                {whyJoinData.map((item, idx) => (
                  <div key={item.id} className="why-join-item">
                    <div className="why-icon-circle">
                      {idx === 0 && <ShieldCheck size={18} />}
                      {idx === 1 && <Star size={18} />}
                      {idx === 2 && <Heart size={18} />}
                      {idx === 3 && <Award size={18} />}
                    </div>
                    <div className="why-join-text">
                      <h4 className="why-item-title">{item.title}</h4>
                      <p className="why-item-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn-explore-opps">
              Explore Opportunities
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
