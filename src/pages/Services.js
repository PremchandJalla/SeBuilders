import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHospital, FaDog, FaTools, FaWrench, FaArrowRight, FaTimes, FaCheckCircle, FaPhone } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      icon: <FaHospital />,
      title: 'Healthcare Construction',
      description: 'Specialized in building state-of-the-art medical facilities, hospitals, and clinics with precision and compliance.',
      features: [
        'OSHPD Compliance & Certification',
        'Advanced MEP Systems Design',
        'Infection Control Protocols',
        'Seismic Safety Standards',
        'Medical Gas Systems',
        'Emergency Power Systems',
        'HVAC Isolation Controls',
        'Clean Room Construction'
      ],
      projects: [
        'Medical Office Buildings',
        'Hospitals & Medical Centers',
        'Outpatient Surgery Centers',
        'Dialysis Centers',
        'Imaging Centers',
        'Laboratory Facilities'
      ],
      certifications: ['OSHPD Certified', 'HCAI Approved', 'Joint Commission Standards'],
      timeline: '12-24 months typical',
      budgetRange: '$300-800 per sq ft'
    },
    {
      id: 2,
      icon: <FaDog />,
      title: 'Veterinary Facilities',
      description: 'Custom-designed veterinary clinics and animal hospitals that prioritize both pet comfort and operational efficiency.',
      features: [
        'Animal-Friendly Design Elements',
        'Specialized Equipment Installation',
        'Noise Control & Acoustics',
        'Separate Cat & Dog Areas',
        'Emergency Treatment Zones',
        'Boarding & Recovery Areas',
        'Advanced Ventilation Systems',
        'Non-Slip Flooring Solutions'
      ],
      projects: [
        'Veterinary Hospitals',
        'Animal Emergency Centers',
        'Specialty Veterinary Clinics',
        'Pet Resort Facilities',
        'Mobile Vet Clinics',
        'Animal Research Facilities'
      ],
      certifications: ['AAHA Standards', 'AVMA Guidelines', 'Local Health Permits'],
      timeline: '8-16 months typical',
      budgetRange: '$200-450 per sq ft'
    },
    {
      id: 3,
      icon: <FaTools />,
      title: 'Tenant Improvements',
      description: 'Transform existing spaces into modern healthcare facilities with our comprehensive tenant improvement services.',
      features: [
        'Space Optimization & Planning',
        'Code Compliance Updates',
        'Fast-Track Project Delivery',
        'MEP System Upgrades',
        'ADA Compliance Modifications',
        'Technology Infrastructure',
        'Sustainable Design Solutions',
        'Minimal Operational Disruption'
      ],
      projects: [
        'Medical Office Conversions',
        'Clinic Renovations',
        'Pharmacy Build-Outs',
        'Dental Office Improvements',
        'Physical Therapy Centers',
        'Urgent Care Facilities'
      ],
      certifications: ['California Contractor License', 'Local Building Permits', 'Energy Compliance'],
      timeline: '4-12 months typical',
      budgetRange: '$150-300 per sq ft'
    },
    {
      id: 4,
      icon: <FaWrench />,
      title: 'Design-Build Automation',
      description: 'Modernize and expand existing facilities while maintaining operations and ensuring minimal disruption.',
      features: [
        'Phased Construction Planning',
        'Occupied Space Coordination',
        'Technology Integration',
        'Building Automation Systems',
        'Energy Management Solutions',
        'Smart Building Controls',
        'IoT Device Installation',
        'Preventive Maintenance Systems'
      ],
      projects: [
        'Hospital Expansions',
        'Equipment Upgrades',
        'System Modernization',
        'Automation Retrofits',
        'Smart Building Conversions',
        'Energy Efficiency Upgrades'
      ],
      certifications: ['Automation Certified', 'Energy Star Partner', 'Smart Building Standards'],
      timeline: '6-18 months typical',
      budgetRange: '$100-400 per sq ft'
    }
  ];

  const openModal = (service) => {
    setSelectedService(service);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedService(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Specialized Services</h1>
            <p>
              With over 15 years of experience, we specialize in healthcare and veterinary construction 
              that meets the highest standards of safety, functionality, and design.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-main section">
        <div className="container">
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  {service.icon}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <ul className="service-highlights">
                  {service.features.slice(0, 3).map((feature, index) => (
                    <li key={index}>
                      <FaCheckCircle className="check-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="service-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => openModal(service)}
                  >
                    Learn More <FaArrowRight />
                  </button>
                  <Link to="/quote" className="btn btn-secondary">
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="services-benefits section bg-light">
        <div className="container">
          <div className="benefits-content">
            <h2>Why Choose SE Builders for Your Project?</h2>
            <div className="benefits-grid">
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle />
                </div>
                <h4>Licensed & Certified</h4>
                <p>OSHPD certified with California General Contractor License #995721. Fully insured and bonded.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle />
                </div>
                <h4>Specialized Expertise</h4>
                <p>15+ years focusing exclusively on healthcare and veterinary construction projects.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle />
                </div>
                <h4>Quality Assurance</h4>
                <p>Rigorous quality control processes and compliance with all healthcare construction regulations.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle />
                </div>
                <h4>On-Time Delivery</h4>
                <p>Proven track record of completing projects on schedule and within budget constraints.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle />
                </div>
                <h4>Ongoing Support</h4>
                <p>Comprehensive warranty and post-construction support for all our projects.</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">
                  <FaCheckCircle />
                </div>
                <h4>Cost Effective</h4>
                <p>Competitive pricing with transparent estimates and no hidden costs or surprises.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>
              Schedule a consultation with our team to discuss your healthcare or veterinary facility project. 
              We'll provide expert guidance and a detailed project proposal.
            </p>
            <div className="cta-actions">
              <Link to="/quote" className="btn btn-primary btn-lg">
                Get Free Quote <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                <FaPhone /> Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-icon">
                {selectedService.icon}
              </div>
              <h3>{selectedService.title}</h3>
              <button className="modal-close" onClick={closeModal}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <p className="modal-description">{selectedService.description}</p>
              
              <div className="modal-section">
                <h4>Key Features & Capabilities</h4>
                <ul className="feature-list">
                  {selectedService.features.map((feature, index) => (
                    <li key={index}>
                      <FaCheckCircle className="check-icon" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-section">
                <h4>Project Types</h4>
                <div className="project-types">
                  {selectedService.projects.map((project, index) => (
                    <span key={index} className="project-tag">{project}</span>
                  ))}
                </div>
              </div>

              <div className="modal-details">
                <div className="detail-item">
                  <h5>Certifications</h5>
                  <p>{selectedService.certifications.join(', ')}</p>
                </div>
                <div className="detail-item">
                  <h5>Timeline</h5>
                  <p>{selectedService.timeline}</p>
                </div>
                <div className="detail-item">
                  <h5>Budget Range</h5>
                  <p>{selectedService.budgetRange}</p>
                </div>
              </div>

              <div className="modal-actions">
                <Link to="/quote" className="btn btn-primary">
                  Get Quote for This Service
                </Link>
                <Link to="/projects" className="btn btn-secondary">
                  View Related Projects
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
