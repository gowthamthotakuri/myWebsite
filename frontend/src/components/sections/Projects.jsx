import React, { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    const mockProjects = [
      {
        id: 1,
        title: 'Performance Optimization - Financial Summary',
        description: '83% processing time reduction through SQL optimization & dedicated thread pool',
        detailedDescription: 'Re-architected financial summary generation by migrating business logic from Java services to optimized SQL views and functions. Implemented dedicated thread pool for parallel processing.',
        technologies: ['Java', 'Spring Boot', 'SQL', 'Thread Pool'],
        category: 'Backend',
        highlights: [
          'Reduced processing time from 60s to 10s',
          'SQL views and functions optimization',
          'Dedicated thread pool implementation',
          'Production-grade performance improvement'
        ],
        github: 'https://github.com/gowthamthotakuri',
        live: '#',
        featured: true
      },
      {
        id: 2,
        title: 'JWT & DPoP Authentication System',
        description: 'Enterprise-grade security implementation with Demonstration of Proof-of-Possession',
        detailedDescription: 'Implemented JWT-based authentication with DPoP tokens to resolve critical security vulnerabilities identified during cybersecurity audits. Met enterprise security standards.',
        technologies: ['Java', 'Spring Boot', 'JWT', 'DPoP', 'Security'],
        category: 'Backend',
        highlights: [
          'JWT token management implementation',
          'DPoP validation system',
          'Security audit compliance',
          'Enterprise authentication standards'
        ],
        github: 'https://github.com/gowthamthotakuri',
        live: '#',
        featured: true
      },
      {
        id: 3,
        title: 'Microsoft Dynamics 365 Integration',
        description: 'Scalable REST APIs for secure internal financial system synchronization',
        detailedDescription: 'Designed and developed scalable REST APIs to enable secure data synchronization between internal systems and Microsoft Dynamics 365. Enterprise-level integration.',
        technologies: ['Java', 'Spring Boot', 'REST APIs', 'Dynamics 365'],
        category: 'Backend',
        highlights: [
          'Scalable REST API design',
          'Data synchronization architecture',
          'Enterprise integration patterns',
          'Microsoft Graph API integration'
        ],
        github: 'https://github.com/gowthamthotakuri',
        live: '#',
        featured: true
      },
      {
        id: 4,
        title: 'HealthNest - Healthcare Platform',
        description: 'Full-stack platform with Spring Boot backend and React frontend',
        detailedDescription: 'Built comprehensive healthcare platform with Spring Boot backend for doctor discovery and appointment booking. Focused on backend API design and database optimization.',
        technologies: ['Spring Boot', 'React.js', 'MySQL', 'REST APIs'],
        category: 'Full-Stack',
        highlights: [
          'RESTful API design patterns',
          'Complex database schema design',
          'Authentication flow implementation',
          'Internship capstone project'
        ],
        github: 'https://github.com/gowthamthotakuri',
        live: '#',
        featured: false
      },
      {
        id: 5,
        title: 'Automated Email Notifications',
        description: 'Proof of Concept using Microsoft Graph API on Azure cloud',
        detailedDescription: 'Built automated email notification service using Microsoft Graph API with service-account authentication, deployed securely on Microsoft Azure.',
        technologies: ['Java', 'Spring Boot', 'Graph API', 'Azure'],
        category: 'Backend',
        highlights: [
          'Microsoft Graph API integration',
          'Azure cloud deployment',
          'Service account authentication',
          'Automated notification system'
        ],
        github: 'https://github.com/gowthamthotakuri',
        live: '#',
        featured: false
      }
    ];
    setProjects(mockProjects);
  }, []);

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-description">
          Backend-focused projects showcasing Java development, system optimization, and enterprise integration capabilities.
        </p>

        <div className="filter-buttons">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <span className="project-badge">{project.category}</span>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="technologies">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>

              <div className="highlights">
                <p className="highlights-title">Key Achievements:</p>
                <ul>
                  {project.highlights.slice(0, 2).map((highlight, idx) => (
                    <li key={idx}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <div className="project-links">
                <a href={project.github} className="project-link" title="View on GitHub">
                  <FaGithub /> GitHub
                </a>
                <a href={project.live} className="project-link" title="View Live">
                  <FaExternalLinkAlt /> Demo
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
