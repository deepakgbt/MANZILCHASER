import React from 'react';
import { Code, Palette, Megaphone, Users, TrendingUp, MoreHorizontal, ArrowRight } from 'lucide-react';
import './Categories.css';

const categoriesData = [
  {
    id: 1,
    title: 'Development',
    jobs: '120+ Jobs',
    icon: Code,
    colorClass: 'blue',
  },
  {
    id: 2,
    title: 'Design',
    jobs: '45+ Jobs',
    icon: Palette,
    colorClass: 'green',
  },
  {
    id: 3,
    title: 'Marketing',
    jobs: '30+ Jobs',
    icon: Megaphone,
    colorClass: 'purple',
  },
  {
    id: 4,
    title: 'Human Resources',
    jobs: '25+ Jobs',
    icon: Users,
    colorClass: 'orange',
  },
  {
    id: 5,
    title: 'Business',
    jobs: '20+ Jobs',
    icon: TrendingUp,
    colorClass: 'teal',
  },
  {
    id: 6,
    title: 'More',
    jobs: 'Explore all',
    icon: MoreHorizontal,
    colorClass: 'pink',
  },
];

export default function Categories() {
  return (
    <section className="categories-section">
      <div className="container">
        
        {/* Header split */}
        <div className="section-header">
          <h2 className="section-title">Popular Categories</h2>
          <a href="/categories" className="view-all-link">
            View all categories <ArrowRight size={16} />
          </a>
        </div>

        {/* Grid layout */}
        <div className="categories-grid">
          {categoriesData.map((category) => {
            const IconComponent = category.icon;
            return (
              <div key={category.id} className="category-card">
                <div className={`category-icon-wrapper ${category.colorClass}`}>
                  <IconComponent size={24} />
                </div>
                <div className="category-details">
                  <h3 className="category-card-title">{category.title}</h3>
                  <span className="category-jobs-count">{category.jobs}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
