import React, { useState, useEffect } from 'react';
import './Skills.css';

const Skills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for skills
    const mockSkills = {
      'Core Java': [
        { name: 'Java (Advanced)', proficiency: 90, icon: '☕' },
        { name: 'OOP Concepts', proficiency: 92, icon: '🔧' },
        { name: 'Collections & Streams', proficiency: 88, icon: '📚' },
        { name: 'Multithreading', proficiency: 85, icon: '⚡' },
      ],
      'Spring Ecosystem': [
        { name: 'Spring Boot', proficiency: 90, icon: '🌱' },
        { name: 'Spring Data JPA', proficiency: 88, icon: '🔗' },
        { name: 'REST APIs', proficiency: 90, icon: '🔌' },
        { name: 'Microservices', proficiency: 82, icon: '📦' },
      ],
      'Databases': [
        { name: 'MySQL', proficiency: 88, icon: '🗄️' },
        { name: 'PostgreSQL', proficiency: 85, icon: '🗄️' },
        { name: 'SQL Optimization', proficiency: 85, icon: '⚡' },
        { name: 'JPA/Hibernate', proficiency: 88, icon: '🔗' },
      ],
      'Security & DevOps': [
        { name: 'JWT Authentication', proficiency: 85, icon: '🔐' },
        { name: 'DPoP', proficiency: 80, icon: '🛡️' },
        { name: 'Docker', proficiency: 75, icon: '🐳' },
        { name: 'Azure', proficiency: 72, icon: '☁️' },
      ],
      'Other': [
        { name: 'Git & GitHub', proficiency: 90, icon: '📚' },
        { name: 'Maven', proficiency: 85, icon: '🔨' },
        { name: 'React.js (Basic)', proficiency: 70, icon: '⚛️' },
        { name: 'Agile/Scrum', proficiency: 85, icon: '📋' },
      ],
    };

    setSkills(mockSkills);
    setLoading(false);
  }, []);

  if (loading) return <div className="loading">Loading skills...</div>;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-description">
          Strong foundation in Java backend development. Specialized in Spring Boot, performance optimization, and database design.
        </p>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, categorySkills]) => (
            <div key={category} className="skill-category">
              <h3 className="category-title">{category}</h3>
              <div className="skills-list">
                {categorySkills.map((skill, index) => (
                  <div key={index} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-icon">{skill.icon}</span>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress" style={{ width: `${skill.proficiency}%` }}></div>
                    </div>
                    <span className="skill-percentage">{skill.proficiency}%</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
