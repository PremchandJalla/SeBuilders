import React from 'react';
import { FaHospital, FaDog, FaTools, FaWrench, FaArrowRight } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaHospital />,
      title: 'Healthcare Construction',
      description: 'Specialized in building state-of-the-art medical facilities, hospitals, and clinics with precision and compliance.',
      features: ['OSHPD Compliance', 'Advanced MEP Systems', 'Infection Control Design']
    },
    {
      icon: <FaDog />,
      title: 'Veterinary Facilities',
      description: 'Custom-designed veterinary clinics and animal hospitals that prioritize both pet comfort and operational efficiency.',
      features: ['Animal-Friendly Design', 'Specialized Equipment Installation', 'Noise Control Systems']
    },
    {
      icon: <FaTools />,
      title: 'Tenant Improvements',
      description: 'Transform existing spaces into modern healthcare facilities with our comprehensive tenant improvement services.',
      features: ['Space Optimization', 'Code Compliance Updates', 'Fast-Track Delivery']
    },
    {
      icon: <FaWrench />,
      title: 'Renovations',
      description: 'Modernize and expand existing facilities while maintaining operations and ensuring minimal disruption.',
      features: ['Phased Construction', 'Occupied Space Work', 'Technology Integration']
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <h2 className="section-title">Our Specialized Services</h2>
        <p className="section-subtitle">
          With over 15 years of experience, we specialize in healthcare and veterinary construction 
          that meets the highest standards of safety, functionality, and design.
        </p>
        
        <div className="services-grid grid grid-2">
          {services.map((service, index) => (
            <div key={index} className="service-card card fade-in">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature}</li>
                ))}
              </ul>
              <button className="service-cta">
                Learn More <FaArrowRight />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
