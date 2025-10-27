import React from 'react';
import { Link } from 'react-router-dom';
import { FaAward, FaHandshake, FaLightbulb, FaCertificate, FaUsers, FaArrowRight } from 'react-icons/fa';
import './About.css';

const About = () => {
  const values = [
    {
      icon: <FaLightbulb />,
      title: 'Innovation',
      description: 'We embrace cutting-edge construction technologies and sustainable building practices to deliver state-of-the-art facilities that meet evolving healthcare needs.'
    },
    {
      icon: <FaHandshake />,
      title: 'Integrity',
      description: 'Our commitment to transparency, honest communication, and ethical business practices has built lasting relationships with clients across Southern California.'
    },
    {
      icon: <FaAward />,
      title: 'Quality',
      description: 'Every project meets the highest standards of craftsmanship, safety, and compliance, ensuring facilities that serve communities for generations.'
    }
  ];

  const teamMembers = [
    {
      name: 'Michael Rodriguez',
      title: 'Founder & CEO',
      experience: '20+ years',
      specialization: 'Healthcare Construction',
      description: 'Licensed general contractor with extensive experience in OSHPD-compliant healthcare facilities.'
    },
    {
      name: 'Sarah Chen',
      title: 'Project Director',
      experience: '15+ years',
      specialization: 'Veterinary Facilities',
      description: 'Expert in animal-friendly design and specialized veterinary equipment installation.'
    },
    {
      name: 'David Thompson',
      title: 'Chief Operations Officer',
      experience: '18+ years',
      specialization: 'Project Management',
      description: 'Oversees all project delivery with focus on timeline and budget management.'
    },
    {
      name: 'Dr. Lisa Martinez',
      title: 'Healthcare Consultant',
      experience: '12+ years',
      specialization: 'Medical Planning',
      description: 'Former hospital administrator providing clinical workflow expertise.'
    }
  ];

  const achievements = [
    {
      icon: <FaCertificate />,
      title: 'OSHPD Certified',
      subtitle: 'Office of Statewide Health Planning and Development',
      description: 'Certified for healthcare facility construction in California'
    },
    {
      icon: <FaAward />,
      title: 'Construction Excellence Award',
      subtitle: '2023 California Construction Association',
      description: 'Recognized for outstanding healthcare facility construction'
    },
    {
      icon: <FaCertificate />,
      title: 'General Contractor License',
      subtitle: 'License #995721',
      description: 'Fully licensed, bonded, and insured in California'
    },
    {
      icon: <FaUsers />,
      title: 'AAHA Standards Compliance',
      subtitle: 'American Animal Hospital Association',
      description: 'Expertise in veterinary facility standards and requirements'
    }
  ];

  const stats = [
    { number: '15+', label: 'Years in Business' },
    { number: '200+', label: 'Projects Completed' },
    { number: '50+', label: 'Healthcare Facilities' },
    { number: '30+', label: 'Veterinary Clinics' },
    { number: '98%', label: 'Client Satisfaction' },
    { number: '$50M+', label: 'Total Project Value' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Building Tomorrow's Facilities</h1>
            <p className="hero-subtitle">
              For over 15 years, SE Builders has been Southern California's trusted partner 
              for healthcare and veterinary construction, delivering excellence in every project.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="mission-section section">
        <div className="container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p className="mission-statement">
              To create exceptional healthcare and veterinary facilities that enhance patient care, 
              improve operational efficiency, and serve communities with unwavering commitment to 
              quality, safety, and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="story-section section bg-light">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <h2>Our Story</h2>
              <div className="story-text">
                <p>
                  Founded in 2008 by Michael Rodriguez, SE Builders began with a simple mission: 
                  to specialize in healthcare construction and become the most trusted name in 
                  Southern California's medical facility construction.
                </p>
                <p>
                  What started as a small team with big dreams has grown into a full-service 
                  construction company with expertise spanning healthcare facilities, veterinary 
                  hospitals, tenant improvements, and design-build automation projects.
                </p>
                <p>
                  Today, we're proud to have completed over 200 projects, earning recognition 
                  for our commitment to excellence, innovation, and client satisfaction. Our 
                  OSHPD certification and specialized expertise make us the go-to choice for 
                  healthcare construction throughout the region.
                </p>
              </div>
            </div>
            <div className="story-image">
              <div className="placeholder-image">
                <span>SE Builders Journey</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header">
            <h2>Our Core Values</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section">
        <div className="container">
          <h2>Our Impact by the Numbers</h2>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="team-section section bg-light">
        <div className="container">
          <div className="section-header">
            <h2>Meet Our Leadership Team</h2>
            <p>Experienced professionals dedicated to your project's success</p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-photo">
                  <div className="placeholder-image">
                    <span>{member.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                </div>
                <div className="team-info">
                  <h3>{member.name}</h3>
                  <h4>{member.title}</h4>
                  <div className="team-meta">
                    <span className="experience">{member.experience}</span>
                    <span className="specialization">{member.specialization}</span>
                  </div>
                  <p>{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Awards */}
      <section className="achievements-section section">
        <div className="container">
          <div className="section-header">
            <h2>Certifications & Recognition</h2>
            <p>Our credentials and industry recognition</p>
          </div>
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <div className="achievement-icon">
                  {achievement.icon}
                </div>
                <h3>{achievement.title}</h3>
                <h4>{achievement.subtitle}</h4>
                <p>{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Work With Us</h2>
            <p>
              Ready to start your healthcare or veterinary facility project? 
              Our experienced team is here to guide you through every step of the process.
            </p>
            <div className="cta-actions">
              <Link to="/quote" className="btn btn-primary btn-lg">
                Get Free Quote <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
