import React, { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import './ProjectModal.css';
import { useDialogFocus } from '../hooks/useDialogFocus';
import { formatProjectDate, type Project } from '../data/project-index';
import { langOf } from '../data/sections';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

type Lightbox = { src: string; alt: string } | null;

/** A real link, not an empty or "#" placeholder from the front matter */
const isRealLink = (href?: string) => Boolean(href && href !== '#');

/**
 * The project's detail view: a full-page article.
 * The header comes from the .md front matter and the body is the .md text as written,
 * so a new project only needs a new .md file.
 */
const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  const titleId = useId();
  const [lightbox, setLightbox] = useState<Lightbox>(null);
  const open = isOpen && Boolean(project);
  const pageRef = useDialogFocus(open && !lightbox, onClose);
  const lightboxRef = useDialogFocus(Boolean(lightbox), () => setLightbox(null));

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  // Each project starts at its top
  useEffect(() => { pageRef.current?.scrollTo(0, 0); }, [project, pageRef]);

  if (!open || !project) return null;

  const zoomProps = (src: string, alt: string) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': `Enlarge image: ${alt || project.title}`,
    onClick: () => setLightbox({ src, alt }),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setLightbox({ src, alt });
      }
    },
  });

  // An image's alt text doubles as its caption: ![caption](path)
  const markdownComponents: Components = {
    img: ({ src, alt = '' }) => (
      <span className="md-figure">
        <img src={src} alt={alt} loading="lazy" className="zoomable-image" {...zoomProps(src ?? '', alt)} />
        {alt && <span className="md-caption" aria-hidden="true">{alt}</span>}
      </span>
    ),
    a: ({ href, children }) => (
      <a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {children}
      </a>
    ),
    table: ({ children }) => (
      <div className="md-table"><table>{children}</table></div>
    ),
  };

  const inProgress = project.status.toLowerCase() === 'in progress';
  const links = [
    isRealLink(project.link) && { href: project.link, kicker: 'See it live', label: 'View project' },
    isRealLink(project.sourceCode) && { href: project.sourceCode!, kicker: 'Read the code', label: 'Source code' },
  ].filter(Boolean) as { href: string; kicker: string; label: string }[];

  return createPortal(
    <>
      <div
        ref={pageRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-hidden={lightbox ? true : undefined}
        tabIndex={-1}
        className="project-page"
      >
        <div className="project-page__bar">
          <button type="button" className="project-page__back" onClick={onClose}>
            <span aria-hidden="true">←</span> All projects
          </button>
          <button type="button" className="project-page__close" onClick={onClose} aria-label="Close project">
            ×
          </button>
        </div>

        <article className="project-article">
          <header className="project-article__intro">
            <p className="project-article__meta">
              {project.date && <span>{formatProjectDate(project.date)}</span>}
              {project.date && <span className="sep" aria-hidden="true">·</span>}
              <span className={inProgress ? 'is-live' : undefined}>{project.status}</span>
            </p>
            <h1 id={titleId} className="project-article__title" lang={langOf(project.title)}>
              {project.title}
              <svg className="project-article__line" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 9 C 70 3, 140 13, 210 7 S 280 8, 297 8" />
              </svg>
            </h1>
            <p className="project-article__stack">
              <strong>Built with</strong> {project.technologies.join(' · ')}
            </p>
          </header>

          <img
            src={project.image}
            alt={project.title}
            className="project-article__hero zoomable-image"
            {...zoomProps(project.image, project.title)}
          />

          <div className="md-body" lang={langOf(project.content || project.description)}>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
              {project.content || project.description}
            </ReactMarkdown>
          </div>

          {links.length > 0 && (
            <footer className="project-article__links">
              {links.map(({ href, kicker, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="project-link">
                  <span className="project-link__kicker">{kicker}</span>
                  <span className="project-link__label">
                    {label}
                    <span className="project-link__arrow" aria-hidden="true">↗</span>
                    <svg className="project-link__line" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M3 9 C 70 3, 140 13, 210 7 S 280 8, 297 8" />
                    </svg>
                  </span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              ))}
            </footer>
          )}
        </article>
      </div>

      {lightbox && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          tabIndex={-1}
          className="lightbox-overlay"
          onClick={() => setLightbox(null)}
        >
          <button aria-label="Close image preview" className="lightbox-close" onClick={() => setLightbox(null)}>
            &times;
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <TransformWrapper
              initialScale={1}
              maxScale={500}
              minScale={0.5}
              wheel={{ step: 0.1 }}
              doubleClick={{ step: 2 }}
              panning={{ disabled: false }}
            >
              {({ zoomIn, zoomOut, resetTransform }) => (
                <>
                  <div className="lightbox-controls">
                    <button className="zoom-btn" aria-label="Zoom in" onClick={() => zoomIn()}>+</button>
                    <button className="zoom-btn" aria-label="Zoom out" onClick={() => zoomOut()}>-</button>
                    <button className="zoom-btn" aria-label="Reset zoom" onClick={() => resetTransform()}>⟲</button>
                  </div>
                  <TransformComponent wrapperClass="lightbox-transform-wrapper">
                    <img src={lightbox.src} alt={lightbox.alt} className="lightbox-image" />
                  </TransformComponent>
                </>
              )}
            </TransformWrapper>
            {lightbox.alt && <p className="lightbox-caption">{lightbox.alt}</p>}
          </div>
        </div>
      )}
    </>,
    document.body
  );
};

export default ProjectModal;
