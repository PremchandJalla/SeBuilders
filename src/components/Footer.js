import React from 'react';
import { 
  FaPhone, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaLinkedin, 
  FaInstagram, 
  FaFacebook, 
  FaTwitter,
  FaTiktok,
  FaCertificate
} from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section footer-about">
            <div className="footer-logo">
              <h3>SE Builders</h3>
              <p className="footer-tagline">Healthcare & Veterinary Construction Specialists</p>
            </div>
            <p className="footer-description">
              Building tomorrow's healthcare and veterinary facilities with precision, 
              innovation, and AI-powered efficiency across Southern California.
            </p>
            <div className="footer-license">
              <FaCertificate />
              <span>Licensed General Contractor – License No. 995721</span>
            </div>
          </div>

          <div className="footer-section footer-contact">
            <h4>Contact Information</h4>
            <div className="contact-info">
              <div className="contact-item">
                <FaPhone />
                <div>
                  <span>(619) 555-0123</span>
                  <small>Mon-Fri 8AM-6PM PST</small>
                </div>
              </div>
              <div className="contact-item">
                <FaEnvelope />
                <div>
                  <span>info@sebuilders.com</span>
                  <small>24/7 Email Support</small>
                </div>
              </div>
              <div className="contact-item">
                <FaMapMarkerAlt />
                <div>
                  <span>1234 Construction Way</span>
                  <small>San Diego, CA 92101</small>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-section footer-links">
            <h4>Quick Links</h4>
            <ul className="footer-nav">
              <li><button onClick={() => scrollToSection('hero')}>Home</button></li>
              <li><button onClick={() => scrollToSection('services')}>Services</button></li>
              <li><button onClick={() => scrollToSection('projects')}>Projects</button></li>
              <li><button onClick={() => scrollToSection('quote')}>Get Quote</button></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>

          <div className="footer-section footer-services">
            <h4>Our Services</h4>
            <ul className="services-list">
              <li>Healthcare Construction</li>
              <li>Veterinary Facilities</li>
              <li>Tenant Improvements</li>
              <li>Medical Renovations</li>
              <li>OSHPD Compliance</li>
              <li>Project Management</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-social">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#linkedin" aria-label="LinkedIn">
                <FaLinkedin />
              </a>
              <a href="#instagram" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#facebook" aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#twitter" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#tiktok" aria-label="TikTok">
                <FaTiktok />
              </a>
            </div>
          </div>

          <div className="footer-copyright">
            <p>&copy; {currentYear} SE Builders. All rights reserved.</p>
            <p>Proudly serving Southern California's healthcare and veterinary construction needs.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
