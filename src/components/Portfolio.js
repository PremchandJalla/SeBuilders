import React from 'react';
import { FaArrowRight, FaAward, FaCertificate } from 'react-icons/fa';
import './Portfolio.css';

const Portfolio = () => {
  const featuredProjects = [
    {
      id: 1,
      title: 'Scripps Health Facility',
      type: 'Healthcare',
      location: 'La Jolla, CA',
      image: '/api/placeholder/600/400',
      description: 'Award-winning 25,000 sq ft medical center with cutting-edge technology'
    },
    {
      id: 2,
      title: 'VCA Animal Hospital',
      type: 'Veterinary',
      location: 'Irvine, CA',
      image: '/api/placeholder/600/400',
      description: 'State-of-the-art 12,000 sq ft veterinary hospital and emergency center'
    },
    {
      id: 3,
      title: 'Kaiser Permanente TI',
      type: 'Tenant Improvement',
      location: 'San Diego, CA',
      image: '/api/placeholder/600/400',
      description: '18,000 sq ft medical office renovation with sustainable design'
    },
    {
      id: 4,
      title: 'Children\'s Hospital Wing',
      type: 'Healthcare',
      location: 'Orange, CA',
      image: '/api/placeholder/600/400',
      description: 'Specialized pediatric wing with family-centered design elements'
    }
  ];

  const achievements = [
    {
      icon: <FaAward />,
      title: 'Licensed General Contractor',
      subtitle: 'License No. 995721'
    },
    {
      icon: <FaCertificate />,
      title: 'OSHPD Certified',
      subtitle: 'Healthcare Construction'
    },
    {
      icon: <FaAward />,
      title: 'Award Winner',
      subtitle: '2023 Construction Excellence'
    }
  ];

  return (
    <section className="section portfolio">
      <div className="container">
        <h2 className="section-title">Featured Portfolio</h2>
        <p className="section-subtitle">
          Showcasing our excellence in healthcare and veterinary construction across Southern California
        </p>

        <div className="featured-projects grid grid-2">
          {featuredProjects.map((project) => (
            <div key={project.id} className="portfolio-card card fade-in">
              <div className="portfolio-image">
                <div className="placeholder-image">
                  <span>{project.title}</span>
                </div>
                <div className="portfolio-overlay">
                  <button className="view-project-btn">
                    View Project <FaArrowRight />
                  </button>
                </div>
              </div>
              <div className="portfolio-content">
                <div className="project-meta">
                  <span className="project-type">{project.type}</span>
                  <span className="project-location">{project.location}</span>
                </div>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-description">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="achievements-section">
          <h3 className="achievements-title">Our Credentials & Recognition</h3>
          <div className="achievements-grid grid grid-3">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-item">
                <div className="achievement-icon">
                  {achievement.icon}
                </div>
                <h4>{achievement.title}</h4>
                <p>{achievement.subtitle}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="portfolio-cta">
          <h3>Ready to Start Your Project?</h3>
          <p>Let's discuss how we can bring your healthcare or veterinary facility vision to life.</p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-lg">
              Schedule Consultation
            </button>
            <button className="btn btn-secondary btn-lg">
              View All Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
