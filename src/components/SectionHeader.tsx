import React, { useEffect, useRef, useState } from 'react';
import { sections, type SectionId } from '../data/sections';

interface SectionHeaderProps {
  id: SectionId;
}

/**
 * A section's heading: the same word as its nav link, with a hand-drawn
 * underline that draws itself the first time the heading scrolls into view.
 */
const SectionHeader: React.FC<SectionHeaderProps> = ({ id }) => {
  const label = sections.find((s) => s.id === id)?.label;
  const ref = useRef<HTMLHeadingElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setDrawn(true);
        observer.disconnect();
      }
    }, { threshold: 1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="section-head">
      <h2 id={`${id}-title`} ref={ref} className={drawn ? 'is-drawn' : undefined}>
        <span className="section-title">
          {label}
          <svg className="section-title__line" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 9 C 70 3, 140 13, 210 7 S 280 8, 297 8" />
          </svg>
        </span>
      </h2>
    </header>
  );
};

export default SectionHeader;
