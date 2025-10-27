import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaFilter, FaTimes, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';
import { projects, serviceTypes } from '../data/projects';
import './Projects.css';

const Projects = () => {
  const [filteredProjects, setFilteredProjects] = useState(projects);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    filterProjects();
  }, [searchTerm, selectedType]); // eslint-disable-line react-hooks/exhaustive-deps

  const filterProjects = () => {
    let filtered = projects;

    // Filter by type
    if (selectedType !== 'All') {
      filtered = filtered.filter(project => project.type === selectedType);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  };

  const openProjectModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const findSimilarProjects = (currentProject) => {
    return projects
      .filter(project => 
        project.id !== currentProject.id && 
        project.type === currentProject.type
      )
      .slice(0, 3);
  };

  return (
    <div className="projects-page">
      {/* Hero Section */}
      <section className="projects-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Our Project Portfolio</h1>
            <p>
              Explore our extensive portfolio of healthcare and veterinary construction projects 
              across Southern California. Each project represents our commitment to excellence and innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="projects-filters section">
        <div className="container">
          <div className="filters-header">
            <h2>Browse Our Projects</h2>
            <p>Filter by project type or search for specific facilities</p>
          </div>
          
          <div className="filters-controls">
            <div className="search-box">
              <FaSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search projects by name, location, or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button 
                  className="clear-search"
                  onClick={() => setSearchTerm('')}
                >
                  <FaTimes />
                </button>
              )}
            </div>
            
            <div className="filter-tabs">
              {serviceTypes.map(type => (
                <button
                  key={type}
                  className={`filter-tab ${selectedType === type ? 'active' : ''}`}
                  onClick={() => setSelectedType(type)}
                >
                  <FaFilter /> {type}
                </button>
              ))}
            </div>
          </div>

          <div className="results-info">
            <p>
              Showing {filteredProjects.length} of {projects.length} projects
              {selectedType !== 'All' && ` in ${selectedType}`}
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid-section section">
        <div className="container">
          {filteredProjects.length > 0 ? (
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <div key={project.id} className="project-card">
                  <div className="project-image">
                    <div className="placeholder-image">
                      <span>{project.title}</span>
                    </div>
                    <div className="project-overlay">
                      <button 
                        className="view-project-btn"
                        onClick={() => openProjectModal(project)}
                      >
                        View Details <FaArrowRight />
                      </button>
                    </div>
                  </div>
                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-type">{project.type}</span>
                      <span className="project-location">
                        <FaMapMarkerAlt /> {project.location}
                      </span>
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-stats">
                      <div className="stat">
                        <span className="stat-label">Size</span>
                        <span className="stat-value">{project.size}</span>
                      </div>
                      <div className="stat">
                        <span className="stat-label">Duration</span>
                        <span className="stat-value">{project.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No projects found</h3>
              <p>Try adjusting your search terms or filters to find more projects.</p>
              <button 
                className="btn btn-primary"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedType('All');
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="projects-cta section bg-light">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Your Project?</h2>
            <p>
              Let's discuss how we can bring your healthcare or veterinary facility vision to life. 
              Our experienced team is ready to guide you through every step of the process.
            </p>
            <div className="cta-actions">
              <Link to="/quote" className="btn btn-primary btn-lg">
                Get Free Quote <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-secondary btn-lg">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-overlay" onClick={closeProjectModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedProject.title}</h3>
              <button className="modal-close" onClick={closeProjectModal}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-body">
              <div className="project-hero-image">
                <div className="placeholder-image large">
                  <span>{selectedProject.title}</span>
                </div>
              </div>
              
              <div className="project-info">
                <div className="project-meta-detailed">
                  <div className="meta-item">
                    <FaMapMarkerAlt className="meta-icon" />
                    <span>{selectedProject.location}</span>
                  </div>
                  <div className="meta-item">
                    <span className="project-type-badge">{selectedProject.type}</span>
                  </div>
                </div>
                
                <p className="project-description-detailed">
                  {selectedProject.description}
                </p>

                <div className="project-details-grid">
                  <div className="detail-card">
                    <h4>Project Size</h4>
                    <p>{selectedProject.size}</p>
                  </div>
                  <div className="detail-card">
                    <h4>Budget</h4>
                    <p>{selectedProject.budget}</p>
                  </div>
                  <div className="detail-card">
                    <h4>Duration</h4>
                    <p>{selectedProject.duration}</p>
                  </div>
                </div>

                <div className="project-features">
                  <h4>Key Features</h4>
                  <ul className="features-list">
                    {selectedProject.features.map((feature, index) => (
                      <li key={index}>
                        <FaArrowRight className="feature-icon" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="similar-projects">
                  <h4>Similar Projects</h4>
                  <div className="similar-projects-grid">
                    {findSimilarProjects(selectedProject).map((similar) => (
                      <div key={similar.id} className="similar-project-card">
                        <h5>{similar.title}</h5>
                        <p>{similar.location}</p>
                        <button 
                          className="link-btn"
                          onClick={() => setSelectedProject(similar)}
                        >
                          View Project <FaArrowRight />
                        </button>
                      </div>
                    ))}
                  </div>
                  {findSimilarProjects(selectedProject).length === 0 && (
                    <p>No similar projects available.</p>
                  )}
                </div>

                <div className="modal-actions">
                  <Link to="/quote" className="btn btn-primary">
                    Get Quote for Similar Project
                  </Link>
                  <Link to="/contact" className="btn btn-secondary">
                    Contact Our Team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
