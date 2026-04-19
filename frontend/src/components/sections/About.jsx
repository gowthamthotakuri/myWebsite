import React from 'react';
import { FaCode, FaServer, FaProjectDiagram } from 'react-icons/fa';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <p>
              I'm a recent graduate (May 2025) with a passion for backend Java development and system design. 
              Currently working as Software Engineer at Evergreen (Insight Global Division), where I focus on 
              high-performance backend systems, microservices architecture, and enterprise integration solutions.
            </p>

            <p>
              Despite being new to the industry, I've already made significant impact: optimized financial summary 
              generation reducing processing time by 83% (from 60s to 10s), implemented JWT-based security with DPoP, 
              and designed scalable REST APIs for Microsoft Dynamics 365 integration. I combine strong fundamentals 
              in Java and Spring Boot with practical experience in performance optimization and security architecture.
            </p>

            <p>
              My educational background includes a strong foundation in data structures, algorithms, and software 
              engineering principles (CGPA: 9.45). I'm committed to continuous learning, following SOLID principles, 
              and building maintainable, production-grade code that scales.
            </p>

            <div className="highlights-grid">
              <div className="highlight-card">
                <FaServer className="highlight-icon" />
                <h4>Backend Focus</h4>
                <p>Java, Spring Boot, Microservices, REST APIs</p>
              </div>
              <div className="highlight-card">
                <FaProjectDiagram className="highlight-icon" />
                <h4>High Performance</h4>
                <p>SQL Optimization, 83% improvement achieved</p>
              </div>
              <div className="highlight-card">
                <FaCode className="highlight-icon" />
                <h4>Security Expert</h4>
                <p>JWT, DPoP, Enterprise Integration</p>
              </div>
            </div>
          </div>

          <div className="about-stats">
            <div className="stat-card">
              <span className="stat-number">9.45</span>
              <p>CGPA at CBIT</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">2</span>
              <p>Production Projects</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">83%</span>
              <p>Performance Improvement</p>
            </div>
            <div className="stat-card">
              <span className="stat-number">Q3</span>
              <p>100% On-time Delivery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
