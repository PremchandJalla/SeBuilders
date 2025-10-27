import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content fade-in">
          <h1 className="hero-title">
            Building Tomorrow's Healthcare & Veterinary Facilities 
            <span className="highlight"> with AI-Powered Precision</span>
          </h1>
          <p className="hero-subtitle">
            Get an instant ball-park quote, explore our projects, or chat with BuilderBot.
          </p>
          <div className="hero-ctas">
            <button 
              className="btn btn-primary btn-lg"
              onClick={() => scrollToSection('quote')}
            >
              Get Your Quote <FaArrowRight />
            </button>
            <button 
              className="btn btn-secondary btn-lg"
              onClick={() => scrollToSection('projects')}
            >
              See Our Work <FaArrowRight />
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>50+</h3>
              <p>Healthcare Facilities Built</p>
            </div>
            <div className="stat">
              <h3>25+</h3>
              <p>Veterinary Clinics</p>
            </div>
            <div className="stat">
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
