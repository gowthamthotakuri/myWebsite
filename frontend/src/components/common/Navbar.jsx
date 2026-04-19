import React from 'react';
import { Link } from 'react-scroll';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="logo">
          <h1>Gowtham</h1>
          <span className="subtitle">Backend Engineer | Java</span>
        </div>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <Link to="home" smooth={true} duration={500} className="nav-link" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          <Link to="about" smooth={true} duration={500} className="nav-link" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link to="skills" smooth={true} duration={500} className="nav-link" onClick={() => setIsOpen(false)}>
            Skills
          </Link>
          <Link to="projects" smooth={true} duration={500} className="nav-link" onClick={() => setIsOpen(false)}>
            Projects
          </Link>
          <Link to="experience" smooth={true} duration={500} className="nav-link" onClick={() => setIsOpen(false)}>
            Experience
          </Link>
          <Link to="contact" smooth={true} duration={500} className="nav-link" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
        </div>

        <div className="social-links">
          <a href="https://github.com/gowthamthotakuri" target="_blank" rel="noopener noreferrer" title="GitHub">
            <FaGithub />
          </a>
          <a href="https://linkedin.com/in/gowtham-thotakuri" target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="mailto:gowthamthotakuri24@gmail.com" title="Email">
            <FaEnvelope />
          </a>
        </div>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <HiX /> : <HiMenu />}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
