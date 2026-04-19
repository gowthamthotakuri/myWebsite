import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Get In Touch</h3>
            <p>I'm always open to new opportunities and interesting projects. Feel free to reach out!</p>
            <div className="contact-methods">
              <a href="mailto:gowthamthotakuri24@gmail.com" className="contact-method">
                <FaEnvelope /> gowthamthotakuri24@gmail.com
              </a>
              <a href="tel:+919182799271" className="contact-method">
                <FaPhoneAlt /> +91-9182799271
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Connect</h3>
            <div className="social-footer">
              <a href="https://github.com/gowthamthotakuri" target="_blank" rel="noopener noreferrer" className="social-btn">
                <FaGithub /> GitHub
              </a>
              <a href="https://linkedin.com/in/gowtham-thotakuri" target="_blank" rel="noopener noreferrer" className="social-btn">
                <FaLinkedin /> LinkedIn
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Location</h3>
            <p>Hyderabad, Telangana</p>
            <p className="timezone">India (IST)</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Thotakuri Gowtham. All rights reserved.</p>
          <p className="tech-stack">Built with React.js, Spring Boot & ❤️</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
