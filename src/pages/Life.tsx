import React from 'react';
import './Life.css';
import SectionHeader from '../components/SectionHeader';
import { lifeItems } from '../data/lifeData';
import { langOf } from '../data/sections';

const experiences = [
  {
    id: 1,
    title: "同樂管樂團音樂會",
    date: "July 2023",
    description: "從高中畢業後，因為大學不在台北，因而斷了好幾年的管樂演出。這次的音樂會讓我重新找回了對音樂的熱情，也讓我了解到音樂對我來說的力量。重新再拾起樂器的過程很艱辛，枯燥乏味的練習與挫折讓我很想放棄。但最後台上演出時的感動是會讓人記一輩子的",
    image: `${import.meta.env.BASE_URL}images/life/2023DTWBperformance.jpg`,
    alt: "Maggie on stage in a black dress, between two euphoniums",
    tags: ["Music", "Performance", "Growth"]
  },
  {
    id: 2,
    title: "Backpacking Through Japan",
    date: "Summer 2023",
    description: "Three weeks exploring Japan taught me so much about minimalism, attention to detail, and finding beauty in simplicity. From Tokyo's bustling streets to Kyoto's serene temples, every moment was a lesson in mindfulness.",
    image: `${import.meta.env.BASE_URL}images/life/2024Tokoyo.jpg`,
    alt: "Maggie in an orange beanie, smiling in front of snow-capped Mount Fuji",
    tags: ["Travel", "Culture", "Adventure"]
  },
  {
    id: 3,
    title: "Volleyball Championship Win",
    date: "October 2023",
    description: "Our team's journey to winning the regional championship was filled with ups and downs. What I learned most was the power of persistence and how individual skills mean nothing without team chemistry.",
    image: `${import.meta.env.BASE_URL}images/life/volleyball.jpg`,
    alt: "Maggie with her volleyball group on an indoor court",
    tags: ["Sports", "Teamwork", "Achievement"]
  }
];

const Life: React.FC = () => {
  return (
    <div className="page-container">
      <SectionHeader id="life" />

      <ul className="life-grid">
        {lifeItems.map((item) => (
          <li key={item.id} className="life-card">
            <span className="life-icon" aria-hidden="true">{item.icon}</span>
            <h3 className="life-title">{item.title}</h3>
            <p>{item.description}</p>
          </li>
        ))}
      </ul>

      <h3 className="life-subhead">Three stories</h3>
      <ol className="stories">
        {experiences.map((story) => (
          <li key={story.id} className="story">
            <div className="story-image">
              <img src={story.image} alt={story.alt} loading="lazy" decoding="async" />
            </div>
            <div className="story-content">
              <p className="story-date meta">{story.date}</p>
              <h4 className="story-title" lang={langOf(story.title)}>{story.title}</h4>
              <p className="story-text" lang={langOf(story.description)}>{story.description}</p>
              <ul className="tag-list" aria-label="Topics">
                {story.tags.map((tag) => <li key={tag} className="tag">{tag}</li>)}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Life;
