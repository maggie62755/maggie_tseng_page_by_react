import React from 'react';
import './Home.css';
import { projectsData } from '../data/project-index';

const Home: React.FC = () => {
  return (
    <div className="page-container hero-inner">
      <div className="hero-photo">
        <img
          src={`${import.meta.env.BASE_URL}images/maggie.jpeg`}
          alt="Portrait of Maggie Tseng outdoors"
          width={400}
          height={400}
          fetchPriority="high"
        />
      </div>

      <div className="hero-text">
        <p className="hero-hello meta">Hi, I'm</p>
        <h1 className="hero-name">Maggie Tseng</h1>
        <p className="hero-altname">
          <span lang="zh-Hant">曾翊瑄</span> · Yi-Hsuan Tseng
        </p>
        <p className="hero-lead">
          Full-stack engineer building web apps and{' '}
          <span className="scribble">
            network management tools
            <svg className="scribble__line" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
              <path d="M3 11 C 48 4, 96 3, 150 7 S 246 14, 297 5" />
            </svg>
          </span>
          .
        </p>
        <ul className="hero-facts meta" aria-label="Quick facts">
          <li><span className="fact-long">Software engineer</span><span className="fact-short">Engineer</span> since 2021</li>
          <li>{projectsData.length} projects</li>
          <li><span className="fact-long">Based in </span>Taiwan</li>
        </ul>
        <p className="hero-aside">Off the keyboard: euphonium, piano, volleyball and travel.</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn--primary">
            See my projects <span className="arrow" aria-hidden="true">→</span>
          </a>
          <a href="#contact" className="btn btn--secondary">Get in touch</a>
        </div>
      </div>
    </div>
  );
};

export default Home;
