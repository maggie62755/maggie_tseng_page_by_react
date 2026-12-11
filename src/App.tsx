import { useState, useEffect, useCallback, useRef } from 'react'
import './App.css'
import './styles/shared.css'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Projects from './pages/Projects'
import Life from './pages/Life'
import Contact from './pages/Contact'
import { sections, type SectionId } from './data/sections'

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function App() {
  const [activeTab, setActiveTab] = useState<SectionId>('home');

  // While a jump scrolls past other sections, the nav stays on its target
  // (otherwise the pen loop would hop through every section on the way)
  const jumpingRef = useRef(false);
  const releaseRef = useRef<() => void>(() => {});

  const goTo = useCallback((id: SectionId) => {
    setActiveTab(id);
    releaseRef.current();
    jumpingRef.current = true;

    // Release once scrolling has been still for a moment, or after 2s at most
    let idle = 0;
    const release = () => {
      jumpingRef.current = false;
      window.clearTimeout(idle);
      window.clearTimeout(cap);
      window.removeEventListener('scroll', onScroll);
      releaseRef.current = () => {};
    };
    const onScroll = () => {
      window.clearTimeout(idle);
      idle = window.setTimeout(release, 150);
    };
    const cap = window.setTimeout(release, 2000);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    releaseRef.current = release;

    document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  }, []);

  // ScrollSpy: mark the section that crosses the middle of the screen
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !jumpingRef.current) setActiveTab(entry.target.id as SectionId);
      });
    }, { rootMargin: '-50% 0px -49% 0px', threshold: 0 });

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts: 1–5 jump to the sections, in nav order
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
      const target = event.target as HTMLElement;
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      const index = Number(event.key) - 1;
      if (Number.isInteger(index) && index >= 0 && index < sections.length) {
        event.preventDefault();
        goTo(sections[index].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo]);

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>
      <Navigation activeTab={activeTab} onTabChange={goTo} />
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero" aria-label="Introduction">
          <Home />
        </section>
        <section id="projects" className="section-block" aria-labelledby="projects-title">
          <Projects />
        </section>
        <section id="resume" className="section-block" aria-labelledby="resume-title">
          <Resume />
        </section>
        <section id="life" className="section-block" aria-labelledby="life-title">
          <Life />
        </section>
        <section id="contact" className="section-block" aria-labelledby="contact-title">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
