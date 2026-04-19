import React, { useState, useEffect } from 'react';
import './Experience.css';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);

  useEffect(() => {
    const mockExperiences = [
      {
        id: 1,
        company: 'Evergreen (Insight Global Division)',
        position: 'Software Engineer',
        startDate: 'Jul 2025',
        endDate: 'Present',
        location: 'Hyderabad, Telangana',
        isCurrent: true,
        description: 'Working on high-performance backend systems and enterprise integration solutions.',
        achievements: [
          'Reduced financial summary processing time by 83% (60s → 10s) through SQL optimization and thread pool implementation',
          'Implemented JWT-based authentication with DPoP (Demonstration of Proof-of-Possession) for critical security requirements',
          'Designed and developed scalable REST APIs for Microsoft Dynamics 365 integration and internal financial systems',
          'Built automated email notification service using Microsoft Graph API with secure service-account deployment on Azure',
          'Served as Scrum Master coordinating sprint ceremonies and achieving 100% on-time delivery for Q3 2025 releases'
        ]
      },
      {
        id: 2,
        company: 'Evergreen (Insight Global Division)',
        position: 'Software Engineering Intern',
        startDate: 'Feb 2025',
        endDate: 'Jun 2025',
        location: 'Hyderabad, Telangana',
        isCurrent: false,
        description: 'Developed full-stack healthcare platform as internship capstone project.',
        achievements: [
          'Developed HealthNest - comprehensive healthcare platform using Spring Boot backend and React frontend',
          'Designed scalable backend services with REST API architecture for doctor discovery and appointment booking',
          'Optimized MySQL database schemas for complex scheduling workflows and concurrent user management',
          'Implemented secure authentication flows and symptom-based disease prediction feature'
        ]
      }
    ];
    setExperiences(mockExperiences);
  }, []);

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-description">
          My journey as a fresh graduate turned backend Java developer. From internship to current role at Evergreen.
        </p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={exp.id} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot"></div>
                {index !== experiences.length - 1 && <div className="timeline-line"></div>}
              </div>

              <div className="timeline-content">
                <div className="exp-header">
                  <div>
                    <h3 className="company-name">{exp.company}</h3>
                    <p className="position">{exp.position}</p>
                  </div>
                  {exp.isCurrent && <span className="current-badge">Current</span>}
                </div>

                <p className="date-location">
                  📅 {exp.startDate} - {exp.endDate} | 📍 {exp.location}
                </p>

                <p className="exp-description">{exp.description}</p>

                <div className="achievements">
                  <h4>Key Achievements:</h4>
                  <ul>
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
