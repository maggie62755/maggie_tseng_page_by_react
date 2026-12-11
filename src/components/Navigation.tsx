import React, { useEffect, useState } from "react";
import { FiHome, FiBriefcase, FiFileText, FiCamera, FiMail } from "react-icons/fi";
import { sections, type SectionId } from "../data/sections";
import "./Navigation.css";

interface NavigationProps {
  activeTab: SectionId;
  onTabChange: (tab: SectionId) => void;
}

const icons: Record<SectionId, React.ReactNode> = {
  home: <FiHome />,
  projects: <FiBriefcase />,
  resume: <FiFileText />,
  life: <FiCamera />,
  contact: <FiMail />,
};

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const [scrolled, setScrolled] = useState(false);

  // The header gains its soft ground (desktop) only once the page has scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, tab: SectionId) => {
    e.preventDefault();
    onTabChange(tab);
  };

  return (
    <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
      <nav className="page-container nav-inner" aria-label="Main navigation">
        <a
          href="#home"
          className="nav-logo"
          aria-label="Maggie, back to top"
          onClick={(e) => handleClick(e, "home")}
        >
          {/* The signature is used as a mask so CSS can recolour it (ink, terracotta on hover) */}
          <span
            className="nav-logo-mark"
            aria-hidden="true"
            style={{ "--logo": `url(${import.meta.env.BASE_URL}images/logo/logo_by_germini.png)` } as React.CSSProperties}
          />
        </a>

        <ul className="nav-list">
          {sections.map((tab, index) => (
            <li key={tab.id} className="nav-item">
              <a
                href={`#${tab.id}`}
                data-id={tab.id}
                aria-current={activeTab === tab.id ? "location" : undefined}
                aria-keyshortcuts={String(index + 1)}
                className={`nav-link ${activeTab === tab.id ? "active" : ""}`}
                onClick={(e) => handleClick(e, tab.id)}
              >
                <span className="nav-icon" aria-hidden="true">{icons[tab.id]}</span>
                <span className="nav-label">{tab.label}</span>
                {/* A pen loop drawn around the current section (round around the icon on phones) */}
                <svg className="nav-circle" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    pathLength={1}
                    d="M60 3 C 20 0, 2 10, 4 22 C 6 36, 60 40, 88 32 C 102 27, 99 8, 74 4 C 62 2, 48 3, 40 5"
                  />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Navigation;
