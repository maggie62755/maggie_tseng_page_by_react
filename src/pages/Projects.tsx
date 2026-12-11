import React, { useState, useCallback } from 'react';
import './Projects.css';
import ProjectModal from '../components/ProjectModal';
import SectionHeader from '../components/SectionHeader';
import { projectsData, formatProjectDate } from '../data/project-index';
import { langOf } from '../data/sections';

const FALLBACK_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNzExIiBoZWlnaHQ9IjQwMCIgdmlld0JveD0iMCAwIDcxMSA0MDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjcxMSIgaGVpZ2h0PSI0MDAiIGZpbGw9IiNGNkU2REUiLz48L3N2Zz4=';

const INITIAL_COUNT = 6;

const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projectsData : projectsData.slice(0, INITIAL_COUNT);

  const closeModal = useCallback(() => setSelectedProject(null), []);

  return (
    <div className="page-container">
      <SectionHeader id="projects" />

      <ul className="projects-grid" id="project-list">
        {visibleProjects.map((project) => {
          const status = project.status.toLowerCase().replace(' ', '-');
          return (
            <li key={project.id} className="project-card">
              <div className="project-image">
                <img
                  src={project.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={(e) => { e.currentTarget.src = FALLBACK_IMAGE; }}
                />
              </div>

              <div className="project-content">
                <p className="project-meta meta">
                  {project.date && <span>{formatProjectDate(project.date)}</span>}
                  {status === 'in-progress' && <span className="status-dot">In progress</span>}
                </p>
                <h3 className="project-title" lang={langOf(project.title)}>
                  <button
                    type="button"
                    className="project-open"
                    aria-haspopup="dialog"
                    onClick={() => setSelectedProject(project.id)}
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="project-description" lang={langOf(project.description)}>
                  {project.description}
                </p>
                <ul className="tag-list project-tags" aria-label="Technologies">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <li key={tech} className="tag">{tech}</li>
                  ))}
                </ul>
                <span className="project-view" aria-hidden="true">
                  Read the details <span className="arrow">→</span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="projects-actions">
        {projectsData.length > INITIAL_COUNT && (
          <button
            type="button"
            className="btn btn--secondary"
            aria-expanded={showAll}
            aria-controls="project-list"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Show fewer projects' : `Show all ${projectsData.length} projects`}
          </button>
        )}
        <a
          href="https://github.com/maggie62755"
          className="link"
          target="_blank"
          rel="noopener noreferrer"
        >
          More code on GitHub ↗
        </a>
      </div>

      <ProjectModal
        project={selectedProject !== null ? projectsData.find(p => p.id === selectedProject) || null : null}
        isOpen={selectedProject !== null}
        onClose={closeModal}
      />
    </div>
  );
};

export default Projects;
