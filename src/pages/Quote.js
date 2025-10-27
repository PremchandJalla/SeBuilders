import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaRocket, FaCheckCircle, FaPhone, FaEnvelope, FaMapMarkerAlt, FaCalculator, FaFileAlt, FaShieldAlt, FaClock } from 'react-icons/fa';
import './Quote.css';

// Mock API functions - Replace with real API calls
const sendOtp = async (phoneNumber) => {
  // TODO: Replace with actual Twilio/Vonage/MessageBird API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate 90% success rate
      if (Math.random() > 0.1) {
        resolve({ success: true, message: 'Code sent successfully' });
      } else {
        reject(new Error('Failed to send verification code. Please try again.'));
      }
    }, 1500);
  });
};

const verifyOtp = async (phoneNumber, code) => {
  // TODO: Replace with actual verification API call
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Mock verification - accept '123456' or match last 6 digits of phone for demo
      const phoneDigits = phoneNumber.replace(/\D/g, '').slice(-6);
      if (code === '123456' || code === phoneDigits) {
        resolve({ success: true, verified: true });
      } else {
        reject(new Error('Invalid verification code. Please try again.'));
      }
    }, 1000);
  });
};

const Quote = () => {
  const [formData, setFormData] = useState({
    projectType: '',
    projectSize: '',
    budget: '',
    location: '',
    timeline: '',
    description: '',
    // Contact info
    name: '',
    email: '',
    phone: '',
    company: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quote, setQuote] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Verified quote state machine
  const [verificationState, setVerificationState] = useState('idle'); // idle → estimated → phone_entered → code_sent → verifying → verified → submitted
  const [verificationData, setVerificationData] = useState({
    phone: '',
    name: '',
    email: '',
    otpCode: '',
    consent: false,
    honeypot: '' // Anti-bot honeypot field
  });
  const [verificationErrors, setVerificationErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const projectTypes = [
    'Healthcare Construction',
    'Veterinary Facility',
    'Tenant Improvement',
    'Design-Build Automation',
    'Renovation/Expansion'
  ];

  const budgetRanges = [
    'Under $500K',
    '$500K - $1M',
    '$1M - $2M',
    '$2M - $5M',
    '$5M - $10M',
    'Over $10M'
  ];

  const timelines = [
    'ASAP',
    '1-3 months',
    '3-6 months',
    '6-12 months',
    '1-2 years',
    'Planning phase'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.projectType) newErrors.projectType = 'Project type is required';
    if (!formData.projectSize) newErrors.projectSize = 'Project size is required';
    if (!formData.budget) newErrors.budget = 'Budget range is required';
    if (!formData.location) newErrors.location = 'Location is required';
    if (!formData.timeline) newErrors.timeline = 'Timeline is required';
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Phone validation
    const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const generateQuote = () => {
    // Simulate AI quote generation
    const baseRates = {
      'Healthcare Construction': { min: 350, max: 800 },
      'Veterinary Facility': { min: 200, max: 450 },
      'Tenant Improvement': { min: 150, max: 300 },
      'Design-Build Automation': { min: 100, max: 400 },
      'Renovation/Expansion': { min: 180, max: 350 }
    };

    const timeframes = {
      'Healthcare Construction': { min: 12, max: 24 },
      'Veterinary Facility': { min: 8, max: 16 },
      'Tenant Improvement': { min: 4, max: 12 },
      'Design-Build Automation': { min: 6, max: 18 },
      'Renovation/Expansion': { min: 6, max: 14 }
    };

    const projectType = formData.projectType;
    const size = parseInt(formData.projectSize.replace(/,/g, '')) || 5000;
    
    const rates = baseRates[projectType] || { min: 200, max: 400 };
    const timeline = timeframes[projectType] || { min: 6, max: 12 };
    
    // Add complexity factors
    let complexityMultiplier = 1;
    if (formData.description.toLowerCase().includes('emergency')) complexityMultiplier += 0.2;
    if (formData.description.toLowerCase().includes('specialized')) complexityMultiplier += 0.15;
    if (formData.description.toLowerCase().includes('oshpd')) complexityMultiplier += 0.25;
    
    const minCost = Math.round(size * rates.min * complexityMultiplier);
    const maxCost = Math.round(size * rates.max * complexityMultiplier);
    
    return {
      estimatedRange: `$${minCost.toLocaleString()} - $${maxCost.toLocaleString()}`,
      duration: `${timeline.min}-${timeline.max} months`,
      costPerSqFt: `$${Math.round(rates.min * complexityMultiplier)}-${Math.round(rates.max * complexityMultiplier)} per sq ft`,
      nextSteps: [
        'Site evaluation and feasibility study',
        'Detailed architectural planning',
        'Permit application and approval',
        'Construction documentation',
        'Project execution and delivery'
      ],
      additionalNotes: formData.projectType === 'Healthcare Construction' 
        ? 'OSHPD compliance and seismic requirements may affect timeline and cost.'
        : formData.projectType === 'Veterinary Facility'
        ? 'Specialized veterinary equipment installation may require additional coordination.'
        : 'Timeline may vary based on permit approval and site conditions.'
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsGenerating(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const generatedQuote = generateQuote();
    setQuote(generatedQuote);
    setIsSubmitted(true);
    setIsGenerating(false);
  };

  const resetForm = () => {
    setFormData({
      projectType: '',
      projectSize: '',
      budget: '',
      location: '',
      timeline: '',
      description: '',
      name: '',
      email: '',
      phone: '',
      company: ''
    });
    setErrors({});
    setIsSubmitted(false);
    setQuote(null);
    setVerificationState('idle');
    setVerificationData({
      phone: '',
      name: '',
      email: '',
      otpCode: '',
      consent: false,
      honeypot: ''
    });
    setVerificationErrors({});
    setOtpSent(false);
    setResendTimer(0);
  };

  // Analytics helper
  const trackEvent = (eventName, data = {}) => {
    if (window.dataLayer) {
      window.dataLayer.push({
        event: eventName,
        ...data
      });
    }
  };

  // Phone number formatting helper
  const formatPhoneNumber = (value) => {
    const phoneNumber = value.replace(/\D/g, '');
    const phoneNumberLength = phoneNumber.length;
    
    if (phoneNumberLength < 4) return phoneNumber;
    if (phoneNumberLength < 7) {
      return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3)}`;
    }
    return `(${phoneNumber.slice(0, 3)}) ${phoneNumber.slice(3, 6)}-${phoneNumber.slice(6, 10)}`;
  };

  // Phone validation helper
  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^\(\d{3}\) \d{3}-\d{4}$/;
    return phoneRegex.test(phone);
  };

  // Verification form handlers
  const handleVerificationInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'phone') {
      const formattedPhone = formatPhoneNumber(value);
      setVerificationData(prev => ({
        ...prev,
        [name]: formattedPhone
      }));
    } else {
      setVerificationData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
    
    // Clear error when user starts typing
    if (verificationErrors[name]) {
      setVerificationErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleOtpInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 6);
    setVerificationData(prev => ({
      ...prev,
      otpCode: value
    }));
    
    if (verificationErrors.otpCode) {
      setVerificationErrors(prev => ({
        ...prev,
        otpCode: ''
      }));
    }
  };

  const validateVerificationForm = () => {
    const newErrors = {};
    
    if (!verificationData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!validatePhoneNumber(verificationData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    
    if (!verificationData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!verificationData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(verificationData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }
    
    if (!verificationData.consent) {
      newErrors.consent = 'You must agree to be contacted';
    }

    // Check honeypot for bots
    if (verificationData.honeypot) {
      newErrors.general = 'Please try again later';
    }
    
    setVerificationErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSendCode = async () => {
    if (!validateVerificationForm()) return;
    
    setIsProcessing(true);
    setVerificationState('phone_entered');
    
    try {
      await sendOtp(verificationData.phone);
      setOtpSent(true);
      setVerificationState('code_sent');
      setResendTimer(30);
      trackEvent('otp_sent', { phone: verificationData.phone });
      
      // Start countdown timer
      const timer = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
    } catch (error) {
      setVerificationErrors({ general: error.message });
      setVerificationState('estimated');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleResendCode = async () => {
    if (resendTimer > 0) return;
    
    setIsProcessing(true);
    try {
      await sendOtp(verificationData.phone);
      setResendTimer(30);
      trackEvent('otp_resent', { phone: verificationData.phone });
      
      const timer = setInterval(() => {
        setResendTimer(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
    } catch (error) {
      setVerificationErrors({ general: error.message });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleVerifyAndSubmit = async () => {
    if (!verificationData.otpCode || verificationData.otpCode.length !== 6) {
      setVerificationErrors({ otpCode: 'Please enter the 6-digit code' });
      return;
    }
    
    setIsProcessing(true);
    setVerificationState('verifying');
    
    try {
      await verifyOtp(verificationData.phone, verificationData.otpCode);
      setVerificationState('verified');
      trackEvent('otp_verified', { phone: verificationData.phone });
      
      // Simulate lead submission
      setTimeout(() => {
        setVerificationState('submitted');
        trackEvent('lead_submitted', {
          phone: verificationData.phone,
          email: verificationData.email,
          project_type: formData.projectType,
          estimated_value: quote.estimatedRange
        });
      }, 1000);
      
    } catch (error) {
      setVerificationErrors({ otpCode: error.message });
      setVerificationState('code_sent');
    } finally {
      setIsProcessing(false);
    }
  };

  // Track estimate shown
  useEffect(() => {
    if (quote && verificationState === 'idle') {
      setVerificationState('estimated');
      trackEvent('estimate_shown', {
        project_type: formData.projectType,
        estimated_value: quote.estimatedRange
      });
    }
  }, [quote]);

  if (isSubmitted && quote) {
    return (
      <div className="quote-page">
        <section className="quote-results">
          <div className="container">
            <div className="results-content">
              <div className="success-header">
                <FaCheckCircle className="success-icon" />
                <h1>Your Project Quote</h1>
                <p>Based on the information provided, here's your estimated project quote:</p>
              </div>

              <div className="quote-summary">
                <div className="quote-header">
                  <h2>{formData.projectType}</h2>
                  <p>{formData.projectSize} sq ft • {formData.location}</p>
                </div>

                <div className="quote-details">
                  <div className="quote-item primary">
                    <h3>Estimated Cost Range</h3>
                    <div className="quote-value">{quote.estimatedRange}</div>
                    <p className="quote-note">{quote.costPerSqFt}</p>
                  </div>
                  
                  <div className="quote-item">
                    <h4>Project Duration</h4>
                    <div className="quote-value secondary">{quote.duration}</div>
                  </div>
                </div>

                <div className="next-steps">
                  <h4>Next Steps</h4>
                  <ul>
                    {quote.nextSteps.map((step, index) => (
                      <li key={index}>
                        <FaCheckCircle className="step-icon" />
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="quote-notes">
                  <p><strong>Important Note:</strong> {quote.additionalNotes}</p>
                </div>
              </div>

              {/* Verified Quote Section */}
              {verificationState === 'submitted' ? (
                <div className="verification-success">
                  <div className="success-icon-wrapper">
                    <FaCheckCircle className="success-icon" />
                  </div>
                  <h3>Quote Request Submitted Successfully!</h3>
                  <p>A project specialist will call within 1 business day with a verified quote.</p>
                  <div className="contact-methods">
                    <div className="contact-method">
                      <FaPhone />
                      <span>{verificationData.phone}</span>
                    </div>
                    <div className="contact-method">
                      <FaEnvelope />
                      <span>{verificationData.email}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="verified-quote-section">
                  <div className="verified-quote-card">
                    <div className="card-header">
                      <FaShieldAlt className="shield-icon" />
                      <h3>Get Your Verified Quote</h3>
                      <p>Enter your phone to receive a call/text from our estimator.</p>
                    </div>

                    {verificationState === 'estimated' && (
                      <div className="verification-form">
                        {/* Honeypot field - hidden from users */}
                        <input
                          type="text"
                          name="honeypot"
                          value={verificationData.honeypot}
                          onChange={handleVerificationInputChange}
                          style={{ display: 'none' }}
                          tabIndex="-1"
                          autoComplete="off"
                        />

                        <div className="form-grid">
                          <div className="form-group">
                            <label htmlFor="verifyPhone">Phone Number *</label>
                            <input
                              type="tel"
                              id="verifyPhone"
                              name="phone"
                              value={verificationData.phone}
                              onChange={handleVerificationInputChange}
                              placeholder="(555) 123-4567"
                              className={verificationErrors.phone ? 'error' : ''}
                              aria-describedby={verificationErrors.phone ? 'phone-error' : undefined}
                            />
                            {verificationErrors.phone && (
                              <span id="phone-error" className="error-message" role="alert">
                                {verificationErrors.phone}
                              </span>
                            )}
                            <small className="input-hint">Format: (XXX) XXX-XXXX (E.164 compatible)</small>
                          </div>

                          <div className="form-group">
                            <label htmlFor="verifyName">Name</label>
                            <input
                              type="text"
                              id="verifyName"
                              name="name"
                              value={verificationData.name}
                              onChange={handleVerificationInputChange}
                              placeholder="Your name (optional)"
                              className={verificationErrors.name ? 'error' : ''}
                            />
                            {verificationErrors.name && (
                              <span className="error-message" role="alert">
                                {verificationErrors.name}
                              </span>
                            )}
                          </div>

                          <div className="form-group full-width">
                            <label htmlFor="verifyEmail">Email Address *</label>
                            <input
                              type="email"
                              id="verifyEmail"
                              name="email"
                              value={verificationData.email}
                              onChange={handleVerificationInputChange}
                              placeholder="your.email@example.com"
                              className={verificationErrors.email ? 'error' : ''}
                            />
                            {verificationErrors.email && (
                              <span className="error-message" role="alert">
                                {verificationErrors.email}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="consent-section">
                          <label className="checkbox-label">
                            <input
                              type="checkbox"
                              name="consent"
                              checked={verificationData.consent}
                              onChange={handleVerificationInputChange}
                              className={verificationErrors.consent ? 'error' : ''}
                            />
                            <span className="checkmark"></span>
                            I agree to be contacted by phone/SMS. Msg/data rates may apply.
                          </label>
                          {verificationErrors.consent && (
                            <span className="error-message" role="alert">
                              {verificationErrors.consent}
                            </span>
                          )}
                        </div>

                        {verificationErrors.general && (
                          <div className="error-message general-error" role="alert" aria-live="polite">
                            {verificationErrors.general}
                          </div>
                        )}

                        <button
                          className="btn btn-primary btn-lg"
                          onClick={handleSendCode}
                          disabled={isProcessing}
                          aria-describedby="send-code-description"
                        >
                          {isProcessing ? (
                            <>
                              <div className="spinner"></div>
                              Sending Code...
                            </>
                          ) : (
                            <>
                              <FaPhone /> Send Code
                            </>
                          )}
                        </button>
                        <p id="send-code-description" className="form-note">
                          We'll text you to confirm it's really you.
                        </p>
                      </div>
                    )}

                    {(verificationState === 'code_sent' || verificationState === 'verifying') && (
                      <div className="otp-verification">
                        <div className="otp-header">
                          <FaClock className="clock-icon" />
                          <h4>Enter Verification Code</h4>
                          <p>We sent a 6-digit code to {verificationData.phone}</p>
                        </div>

                        <div className="otp-input-section">
                          <label htmlFor="otpCode" className="sr-only">6-digit verification code</label>
                          <input
                            type="text"
                            id="otpCode"
                            name="otpCode"
                            value={verificationData.otpCode}
                            onChange={handleOtpInputChange}
                            placeholder="000000"
                            maxLength="6"
                            className={`otp-input ${verificationErrors.otpCode ? 'error' : ''}`}
                            autoFocus
                            aria-describedby={verificationErrors.otpCode ? 'otp-error' : 'otp-help'}
                          />
                          {verificationErrors.otpCode && (
                            <span id="otp-error" className="error-message" role="alert">
                              {verificationErrors.otpCode}
                            </span>
                          )}
                          <p id="otp-help" className="form-note">
                            Enter the 6-digit code sent to your phone
                          </p>
                        </div>

                        <div className="otp-actions">
                          <button
                            className="btn btn-primary btn-lg"
                            onClick={handleVerifyAndSubmit}
                            disabled={isProcessing || verificationData.otpCode.length !== 6}
                          >
                            {isProcessing ? (
                              <>
                                <div className="spinner"></div>
                                {verificationState === 'verifying' ? 'Verifying...' : 'Processing...'}
                              </>
                            ) : (
                              <>
                                <FaCheckCircle /> Verify & Request Quote
                              </>
                            )}
                          </button>

                          <button
                            className="btn btn-link"
                            onClick={handleResendCode}
                            disabled={resendTimer > 0 || isProcessing}
                          >
                            {resendTimer > 0 ? `Resend code in ${resendTimer}s` : 'Resend code'}
                          </button>
                        </div>

                        {verificationErrors.general && (
                          <div className="error-message general-error" role="alert" aria-live="polite">
                            {verificationErrors.general}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="legal-links">
                      <Link to="/privacy" className="legal-link">Privacy Policy</Link>
                      <span className="separator">•</span>
                      <Link to="/terms" className="legal-link">Terms of Service</Link>
                      {/* <div className="recaptcha-placeholder">
                        This site is protected by reCAPTCHA and the Google Privacy Policy and Terms of Service apply.
                      </div> */}
                    </div>
                  </div>
                </div>
              )}

              {verificationState !== 'submitted' && (
                <div className="contact-confirmation">
                  <h3>Standard Quote Process</h3>
                  <p>
                    Alternatively, our team will reach out to <strong>{formData.name}</strong> within 24 hours to discuss your project.
                  </p>
                  <div className="contact-methods">
                    <div className="contact-method">
                      <FaEnvelope />
                      <span>{formData.email}</span>
                    </div>
                    <div className="contact-method">
                      <FaPhone />
                      <span>{formData.phone}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="results-actions">
                <Link to="/contact" className="btn btn-primary btn-lg">
                  Schedule Consultation
                </Link>
                <button className="btn btn-secondary btn-lg" onClick={resetForm}>
                  Get Another Quote
                </button>
                <Link to="/projects" className="btn btn-outline">
                  View Similar Projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="quote-page">
      {/* Hero Section */}
      <section className="quote-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Get Your Project Quote</h1>
            <p>
              Get an instant, accurate estimate for your healthcare or veterinary construction project. 
              Our system leverages 15+ years of project data to provide a detailed quote in minutes.
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="quote-form-section section">
        <div className="container">
          <form onSubmit={handleSubmit} className="quote-form">
            {/* Project Information */}
            <div className="form-section">
              <h2><FaFileAlt /> Project Information</h2>
              
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="projectType">Project Type *</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className={errors.projectType ? 'error' : ''}
                  >
                    <option value="">Select project type</option>
                    {projectTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  {errors.projectType && <span className="error-message">{errors.projectType}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="projectSize">Project Size (sq ft) *</label>
                  <input
                    type="text"
                    id="projectSize"
                    name="projectSize"
                    value={formData.projectSize}
                    onChange={handleInputChange}
                    placeholder="e.g., 5,000"
                    className={errors.projectSize ? 'error' : ''}
                  />
                  {errors.projectSize && <span className="error-message">{errors.projectSize}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="budget">Budget Range *</label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className={errors.budget ? 'error' : ''}
                  >
                    <option value="">Select budget range</option>
                    {budgetRanges.map(range => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                  {errors.budget && <span className="error-message">{errors.budget}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="location">Location *</label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="City, State"
                    className={errors.location ? 'error' : ''}
                  />
                  {errors.location && <span className="error-message">{errors.location}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="timeline">Desired Timeline *</label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className={errors.timeline ? 'error' : ''}
                  >
                    <option value="">Select timeline</option>
                    {timelines.map(time => (
                      <option key={time} value={time}>{time}</option>
                    ))}
                  </select>
                  {errors.timeline && <span className="error-message">{errors.timeline}</span>}
                </div>
              </div>

              <div className="form-group full-width">
                <label htmlFor="description">Project Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Describe your project requirements, special features, compliance needs, etc."
                />
              </div>
            </div>

            {/* Contact Information */}
            <div className="form-section">
              <h2><FaPhone /> Contact Information</h2>
              
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className={errors.name ? 'error' : ''}
                  />
                  {errors.name && <span className="error-message">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company/Organization</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="Company name (optional)"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    className={errors.email ? 'error' : ''}
                  />
                  {errors.email && <span className="error-message">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="(xxx) xxx-xxxx"
                    className={errors.phone ? 'error' : ''}
                  />
                  {errors.phone && <span className="error-message">{errors.phone}</span>}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="form-submit">
              <button 
                type="submit" 
                className="btn btn-primary btn-lg"
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <div className="spinner"></div>
                    Generating Quote...
                  </>
                ) : (
                  <>
                    <FaCalculator /> Generate Quote
                  </>
                )}
              </button>
              <p className="form-note">
                Your quote will be generated instantly using our advanced estimation system based on 15+ years of project data.
              </p>
            </div>
          </form>
        </div>
      </section>

      {/* Additional Info */}
      <section className="quote-info section bg-light">
        <div className="container">
          <div className="info-content">
            <h2>Why Choose Our Quote System?</h2>
            <div className="features-grid">
              <div className="feature">
                <FaRocket className="feature-icon" />
                <h4>Instant Results</h4>
                <p>Get accurate estimates in minutes, not days</p>
              </div>
              <div className="feature">
                <FaCalculator className="feature-icon" />
                <h4>Experience-Based Accuracy</h4>
                <p>Precise estimates based on 15+ years of construction project data</p>
              </div>
              <div className="feature">
                <FaCheckCircle className="feature-icon" />
                <h4>Detailed Breakdown</h4>
                <p>Comprehensive cost analysis with timeline estimates</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Quote;
