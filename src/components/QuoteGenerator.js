import React, { useState } from 'react';
import { FaCalculator, FaMapMarkerAlt, FaBuilding, FaDollarSign } from 'react-icons/fa';
import './QuoteGenerator.css';

const QuoteGenerator = () => {
  const [formData, setFormData] = useState({
    projectType: '',
    size: '',
    budget: '',
    location: ''
  });
  const [step, setStep] = useState(1);
  const [estimate, setEstimate] = useState(null);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    company: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleContactChange = (e) => {
    setContactData({
      ...contactData,
      [e.target.name]: e.target.value
    });
  };

  const generateEstimate = () => {
    // Simulate AI-powered estimate generation
    const baseCost = {
      'healthcare': 400,
      'veterinary': 350,
      'ti': 250,
      'renovation': 200
    };

    const multiplier = baseCost[formData.projectType] || 300;
    const size = parseInt(formData.size) || 1000;
    const low = Math.round(size * multiplier * 0.8);
    const high = Math.round(size * multiplier * 1.2);
    const weeks = Math.round(size / 200);

    setEstimate({
      low: low.toLocaleString(),
      high: high.toLocaleString(),
      weeks: weeks
    });
    setStep(2);
  };

  const submitContactInfo = () => {
    // Simulate contact form submission
    setStep(3);
  };

  const resetForm = () => {
    setFormData({ projectType: '', size: '', budget: '', location: '' });
    setContactData({ name: '', email: '', phone: '', company: '' });
    setEstimate(null);
    setStep(1);
  };

  return (
    <section id="quote" className="section quote-generator">
      <div className="container">
        <h2 className="section-title">AI-Powered Quote Generator</h2>
        <p className="section-subtitle">
          Get an instant ballpark estimate for your healthcare or veterinary construction project
        </p>

        <div className="quote-form-container">
          {step === 1 && (
            <div className="quote-form fade-in">
              <div className="form-header">
                <FaCalculator className="form-icon" />
                <h3>Project Details</h3>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>
                    <FaBuilding /> Project Type
                  </label>
                  <select 
                    name="projectType" 
                    value={formData.projectType}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Project Type</option>
                    <option value="healthcare">Healthcare Facility</option>
                    <option value="veterinary">Veterinary Clinic</option>
                    <option value="ti">Tenant Improvement</option>
                    <option value="renovation">Renovation</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    <FaBuilding /> Approximate Size (sq ft)
                  </label>
                  <input
                    type="number"
                    name="size"
                    value={formData.size}
                    onChange={handleInputChange}
                    placeholder="e.g., 5000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>
                    <FaDollarSign /> Budget Range
                  </label>
                  <select 
                    name="budget" 
                    value={formData.budget}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Budget Range</option>
                    <option value="under-500k">Under $500K</option>
                    <option value="500k-1m">$500K - $1M</option>
                    <option value="1m-2m">$1M - $2M</option>
                    <option value="2m-plus">$2M+</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    <FaMapMarkerAlt /> Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, State or ZIP Code"
                  />
                </div>
              </div>

              <button 
                className="btn btn-primary btn-lg"
                onClick={generateEstimate}
                disabled={!formData.projectType || !formData.size}
              >
                Generate Estimate
              </button>
            </div>
          )}

          {step === 2 && estimate && (
            <div className="estimate-results fade-in">
              <div className="estimate-header">
                <h3>Your Estimated Project Cost</h3>
                <p>Based on our AI analysis and historical data</p>
              </div>

              <div className="estimate-details">
                <div className="estimate-item">
                  <span className="estimate-label">Estimated Cost Range:</span>
                  <span className="estimate-value">${estimate.low} - ${estimate.high}</span>
                </div>
                <div className="estimate-item">
                  <span className="estimate-label">Estimated Timeline:</span>
                  <span className="estimate-value">{estimate.weeks} weeks</span>
                </div>
              </div>

              <div className="estimate-disclaimer">
                <p>
                  <strong>Note:</strong> This is a preliminary estimate based on typical project parameters. 
                  Actual costs may vary based on specific requirements, materials, and site conditions.
                </p>
              </div>

              <div className="contact-form">
                <h4>Want a verified quote? Enter your contact information:</h4>
                
                <div className="form-grid">
                  <div className="form-group">
                    <input
                      type="text"
                      name="name"
                      value={contactData.name}
                      onChange={handleContactChange}
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="email"
                      name="email"
                      value={contactData.email}
                      onChange={handleContactChange}
                      placeholder="Email Address"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="tel"
                      name="phone"
                      value={contactData.phone}
                      onChange={handleContactChange}
                      placeholder="Phone Number"
                    />
                  </div>
                  <div className="form-group">
                    <input
                      type="text"
                      name="company"
                      value={contactData.company}
                      onChange={handleContactChange}
                      placeholder="Company/Organization"
                    />
                  </div>
                </div>

                <div className="contact-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={submitContactInfo}
                    disabled={!contactData.name || !contactData.email}
                  >
                    Get Verified Quote
                  </button>
                  <button 
                    className="btn btn-secondary"
                    onClick={resetForm}
                  >
                    Start Over
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="thank-you-message fade-in">
              <div className="thank-you-content">
                <h3>Thank You!</h3>
                <p>
                  We've received your information and will be in touch shortly with a detailed, 
                  verified quote for your project.
                </p>
                <p>
                  A member of our team will contact you within 24 hours to discuss your project 
                  requirements and provide a comprehensive proposal.
                </p>
                <button 
                  className="btn btn-primary"
                  onClick={resetForm}
                >
                  Generate Another Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default QuoteGenerator;
