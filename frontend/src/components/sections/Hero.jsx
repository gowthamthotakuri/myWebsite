import React from 'react';
import { FaDownload } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        <div className="hero-content fade-in">
          <h1 className="hero-title">Thotakuri Gowtham</h1>
          <h2 className="hero-subtitle">Backend Java Developer | Spring Boot Specialist</h2>
          <p className="hero-description">
            Recent graduate (2025) passionate about building high-performance backend systems. 
            Specialized in Java, Spring Boot, microservices, and performance optimization. 
            Achieved 83% performance improvement on day-1 at work!
          </p>
          <div className="hero-stats">
            <div className="stat">
              <h3>9.45</h3>
              <p>CGPA (ECE)</p>
            </div>
            <div className="stat">
              <h3>83%</h3>
              <p>Performance Gain</p>
            </div>
            <div className="stat">
              <h3>100%</h3>
              <p>On-time Delivery</p>
            </div>
          </div>
          <div className="hero-cta">
            <button className="btn btn-primary">
              <FaDownload /> Download Resume
            </button>
            <button className="btn btn-secondary">Get In Touch</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            <span>J</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
