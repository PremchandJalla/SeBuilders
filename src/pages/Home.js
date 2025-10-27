import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheckCircle, FaHospital, FaDog, FaTools, FaPhone, FaEnvelope } from 'react-icons/fa';
import { projects } from '../data/projects';
import './Home.css';

const Home = () => {
  useEffect(() => {
    // Add fade-in animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    const animateElements = document.querySelectorAll('.fade-in');
    animateElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content fade-in">
            <h1 className="hero-title">
              Building Tomorrow's <span className="highlight">Healthcare Facilities</span>
            </h1>
            <p className="hero-subtitle">
              Specialized construction for healthcare and veterinary facilities across Southern California. 
              Licensed, certified, and committed to excellence in every project.
            </p>
            <div className="hero-cta">
              <Link to="/quote" className="btn btn-primary btn-lg">
                Get Instant Quote <FaArrowRight />
              </Link>
              <Link to="/projects" className="btn btn-secondary btn-lg">
                View Projects <FaArrowRight />
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">15+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">200+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">OSHPD</span>
                <span className="stat-label">Certified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview section">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Our Specialized Services</h2>
            <p className="section-subtitle">
              Expert construction services tailored for healthcare and veterinary facilities
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card fade-in">
              <div className="service-icon">
                <FaHospital />
              </div>
              <h3>Healthcare Construction</h3>
              <p>OSHPD-compliant medical facilities with advanced MEP systems and infection control design.</p>
              <Link to="/services" className="service-link">
                Learn More <FaArrowRight />
              </Link>
            </div>
            <div className="service-card fade-in">
              <div className="service-icon">
                <FaDog />
              </div>
              <h3>Veterinary Facilities</h3>
              <p>Animal-friendly designs with specialized equipment installation and noise control systems.</p>
              <Link to="/services" className="service-link">
                Learn More <FaArrowRight />
              </Link>
            </div>
            <div className="service-card fade-in">
              <div className="service-icon">
                <FaTools />
              </div>
              <h3>Tenant Improvements</h3>
              <p>Transform existing spaces with fast-track delivery and code compliance updates.</p>
              <Link to="/services" className="service-link">
                Learn More <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="featured-projects section bg-light">
        <div className="container">
          <div className="section-header fade-in">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Showcasing our excellence in healthcare and veterinary construction
            </p>
          </div>
          <div className="projects-carousel">
            {featuredProjects.map((project, index) => (
              <div key={project.id} className="project-card fade-in" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="project-image">
                  <div className="placeholder-image">
                    <span>{project.title}</span>
                  </div>
                  <div className="project-overlay">
                    <Link to={`/projects`} className="view-project-btn">
                      View Project <FaArrowRight />
                    </Link>
                  </div>
                </div>
                <div className="project-content">
                  <div className="project-meta">
                    <span className="project-type">{project.type}</span>
                    <span className="project-location">{project.location}</span>
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="projects-cta fade-in">
            <Link to="/projects" className="btn btn-primary">
              View All Projects <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us section">
        <div className="container">
          <div className="content-grid">
            <div className="content-text fade-in">
              <h2>Why Choose SE Builders?</h2>
              <div className="features-list">
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <div>
                    <h4>Licensed & Certified</h4>
                    <p>OSHPD certified with California General Contractor License #995721</p>
                  </div>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <div>
                    <h4>Specialized Expertise</h4>
                    <p>15+ years focusing exclusively on healthcare and veterinary construction</p>
                  </div>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <div>
                    <h4>Quality Assurance</h4>
                    <p>Rigorous quality control and compliance with all healthcare regulations</p>
                  </div>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <div>
                    <h4>On-Time Delivery</h4>
                    <p>Proven track record of completing projects on schedule and within budget</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-image fade-in">
              <div className="placeholder-image large">
                <span>Construction Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content fade-in">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Get a professional quote for your healthcare or veterinary facility project. 
              Our team is ready to bring your vision to life.
            </p>
            <div className="cta-actions">
              <Link to="/quote" className="btn btn-primary btn-lg">
                Get Free Quote <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                <FaPhone /> Schedule Call
              </Link>
            </div>
            <div className="contact-info">
              <span><FaPhone /> (619) 555-0123</span>
              <span><FaEnvelope /> info@sebuilders.com</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
