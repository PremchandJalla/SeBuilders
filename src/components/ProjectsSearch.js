import React, { useState } from 'react';
import { FaSearch, FaFilter, FaMapMarkerAlt, FaCalendar } from 'react-icons/fa';
import './ProjectsSearch.css';

const ProjectsSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [filteredProjects, setFilteredProjects] = useState([]);

  const mockProjects = [
    {
      id: 1,
      title: 'Valley Medical Center',
      type: 'healthcare',
      location: 'San Diego, CA',
      size: '15,000 sq ft',
      completed: '2023',
      image: '/api/placeholder/400/300',
      description: 'State-of-the-art medical facility with advanced imaging center'
    },
    {
      id: 2,
      title: 'Coastal Veterinary Hospital',
      type: 'veterinary',
      location: 'Newport Beach, CA',
      size: '8,500 sq ft',
      completed: '2023',
      image: '/api/placeholder/400/300',
      description: 'Modern veterinary hospital with surgical suites and boarding'
    },
    {
      id: 3,
      title: 'Orange County Clinic TI',
      type: 'ti',
      location: 'Orange, CA',
      size: '5,200 sq ft',
      completed: '2022',
      image: '/api/placeholder/400/300',
      description: 'Tenant improvement for multi-specialty medical practice'
    },
    {
      id: 4,
      title: 'Riverside Animal Care',
      type: 'veterinary',
      location: 'Riverside, CA',
      size: '6,800 sq ft',
      completed: '2022',
      image: '/api/placeholder/400/300',
      description: '24-hour emergency veterinary facility with trauma center'
    },
    {
      id: 5,
      title: 'Pacific Dental Group',
      type: 'healthcare',
      location: 'Carlsbad, CA',
      size: '4,500 sq ft',
      completed: '2023',
      image: '/api/placeholder/400/300',
      description: 'Modern dental facility with digital imaging and OR'
    },
    {
      id: 6,
      title: 'Westside Medical Renovation',
      type: 'renovation',
      location: 'Los Angeles, CA',
      size: '12,000 sq ft',
      completed: '2021',
      image: '/api/placeholder/400/300',
      description: 'Complete renovation of existing medical building'
    }
  ];

  React.useEffect(() => {
    let filtered = mockProjects;

    if (selectedFilter !== 'all') {
      filtered = filtered.filter(project => project.type === selectedFilter);
    }

    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredProjects(filtered);
  }, [searchTerm, selectedFilter]);

  const findSimilarProjects = (projectType) => {
    setSelectedFilter(projectType);
    setSearchTerm('');
  };

  return (
    <section id="projects" className="section projects-search">
      <div className="container">
        <h2 className="section-title">Explore Our Projects</h2>
        <p className="section-subtitle">
          Search through our portfolio of healthcare and veterinary construction projects
        </p>

        <div className="search-controls">
          <div className="search-bar">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search projects by name, location, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="filter-controls">
            <FaFilter className="filter-icon" />
            <select 
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
            >
              <option value="all">All Projects</option>
              <option value="healthcare">Healthcare</option>
              <option value="veterinary">Veterinary</option>
              <option value="ti">Tenant Improvements</option>
              <option value="renovation">Renovations</option>
            </select>
          </div>
        </div>

        <div className="projects-grid grid grid-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card card fade-in">
              <div className="project-image">
                <div className="placeholder-image">
                  <span>{project.title}</span>
                </div>
                <div className="project-type-badge">{project.type}</div>
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-details">
                  <div className="project-detail">
                    <FaMapMarkerAlt />
                    <span>{project.location}</span>
                  </div>
                  <div className="project-detail">
                    <FaCalendar />
                    <span>Completed {project.completed}</span>
                  </div>
                  <div className="project-detail">
                    <span className="size-label">Size:</span>
                    <span>{project.size}</span>
                  </div>
                </div>

                <div className="project-actions">
                  <button className="btn btn-primary btn-sm">
                    View Details
                  </button>
                  <button 
                    className="btn btn-secondary btn-sm"
                    onClick={() => findSimilarProjects(project.type)}
                  >
                    Find Similar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="no-results">
            <h3>No projects found</h3>
            <p>Try adjusting your search terms or filters to find more projects.</p>
            <button 
              className="btn btn-primary"
              onClick={() => {
                setSearchTerm('');
                setSelectedFilter('all');
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

        <div className="view-more">
          <button className="btn btn-secondary btn-lg">
            View Complete Portfolio
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSearch;
