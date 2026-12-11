import React from 'react';
import './Resume.css';
import SectionHeader from '../components/SectionHeader';

interface TimelineEntry {
  dates: string;
  role: string;
  place: string;
  placeZh?: string;
  points: string[];
}

const work: TimelineEntry[] = [
  {
    dates: '2023 – Present',
    role: 'Software Engineer',
    place: 'Genix Networks',
    placeZh: '美商正思網路股份有限公司',
    points: [
      'Develop and maintain an enterprise network management system',
      'Improve system performance and user experience',
      'Take part in system architecture design and technical decisions',
    ],
  },
  {
    dates: '2021 – 2023',
    role: 'Software Engineer',
    place: 'Gentek Networks',
    placeZh: '正文科技股份有限公司',
    points: [
      'Developed a network device management platform',
      'Built key feature modules and system integrations',
      'Supported the team’s R&D and product improvements',
    ],
  },
];

const education: TimelineEntry[] = [
  {
    dates: '2019 – 2021',
    role: "Master's in Computer Science and Information Engineering",
    place: 'National Taiwan Normal University',
    points: [
      'Research focus: networking and system development',
      'Thesis: Cloud MQTT Broker Design for Heterogeneous-Message-Flow Applications',
    ],
  },
  {
    dates: '2015 – 2019',
    role: "Bachelor's in Computer Science and Information Engineering",
    place: 'National University of Tainan',
    points: ['Built a solid foundation in programming'],
  },
];

const skills = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Vue.js'] },
  { group: 'Backend', items: ['Node.js', 'Python', 'Java', 'C++', 'Database'] },
  { group: 'Network & systems', items: ['Network Management', 'System Integration', 'Performance Optimization', 'Linux'] },
  { group: 'Tools', items: ['Git', 'Docker', 'AWS', 'Agile Development'] },
];

/**
 * One line runs down the left; each entry hangs a dot on it (filled for the
 * current one). The organisation leads in bold, its Chinese name beside it;
 * the role (or degree) sits under it in terracotta.
 */
const Timeline: React.FC<{ entries: TimelineEntry[] }> = ({ entries }) => (
  <ol className="timeline">
    {entries.map((entry) => (
      <li
        key={entry.dates + entry.place}
        className={`timeline-item${entry.dates.includes('Present') ? ' is-current' : ''}`}
      >
        <p className="timeline-date meta">{entry.dates}</p>
        <h4 className="timeline-place">
          {entry.place}
          {entry.placeZh && <span className="timeline-place-zh" lang="zh-Hant">{entry.placeZh}</span>}
        </h4>
        <p className="timeline-role">{entry.role}</p>
        <ul className="timeline-points">
          {entry.points.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </li>
    ))}
  </ol>
);

const Resume: React.FC = () => {
  return (
    <div className="page-container">
      <SectionHeader id="resume" />

      <div className="resume-body">
        <div className="resume-block">
          <h3>Work</h3>
          <Timeline entries={work} />
        </div>

        <div className="resume-block">
          <h3>Education</h3>
          <Timeline entries={education} />
        </div>

        <div className="resume-block">
          <h3>Skills</h3>
          <dl className="skills">
            {skills.map((row) => (
              <div key={row.group} className="skill-row">
                <dt className="meta">{row.group}</dt>
                <dd>
                  <ul className="tag-list">
                    {row.items.map((item) => <li key={item} className="tag">{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Resume;
