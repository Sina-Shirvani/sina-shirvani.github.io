import React, { useEffect, useRef, useState } from 'react';
import { Navigation, Hero, TechnologyStrip, Footer } from './site-layout.jsx';
import { About, Skills, Experience, Contributions, Credentials, Contact } from './sections.jsx';
import { Projects } from './projects.jsx';

export function Portfolio() {
  const shell = useRef(null);
  const scrollProgress = useRef(null);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [lightTheme, setLightTheme] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'light'; }
    catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = lightTheme ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', document.documentElement.dataset.theme); }
    catch { /* The theme still works when storage is unavailable. */ }
  }, [lightTheme]);

  useEffect(() => {
    const sections = Array.from(shell.current.querySelectorAll('section[id]'));
    const header = shell.current.querySelector('.site-nav');
    function updateBackToTop() {
      setShowBackToTop(window.scrollY >= window.innerHeight);
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const completion = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      scrollProgress.current?.style.setProperty('--scroll-completion', completion);
      const boundary = header.getBoundingClientRect().bottom + 32;
      const current = sections.findLast(section => section.getBoundingClientRect().top <= boundary);
      setActiveSection(current?.id ?? '');
    }

    function closeMenuOutside(event) {
      const menu = shell.current.querySelector('.mobile-menu');
      if (!menu.contains(event.target)) menu.open = false;
    }

    updateBackToTop();
    window.addEventListener('scroll', updateBackToTop, { passive: true });
    window.addEventListener('resize', updateBackToTop);
    document.addEventListener('click', closeMenuOutside);
    return () => {
      window.removeEventListener('scroll', updateBackToTop);
      window.removeEventListener('resize', updateBackToTop);
      document.removeEventListener('click', closeMenuOutside);
    };
  }, []);

  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView();
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-section-revealed', '');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -12% 0px' });
    shell.current.querySelectorAll('.section-block .section-heading').forEach(heading => observer.observe(heading));
    return () => observer.disconnect();
  }, []);

  function focusDestination(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    const section = link && document.getElementById(link.hash.slice(1));
    if (!section) return;
    section.tabIndex = -1;
    section.focus({ preventScroll: true });
    shell.current.querySelector('.mobile-menu').open = false;
  }

  function closeMenuOnEscape(event) {
    const menu = event.target.closest('.mobile-menu[open]');
    if (event.key === 'Escape' && menu) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  }

  return (
    <div onClick={focusDestination} onKeyDown={closeMenuOnEscape}>
      <a className="skip-link" href="#portfolio-content">Skip to content</a>
      <div className="scroll-progress" ref={scrollProgress} aria-hidden="true" />
      <main id="top" className="site-shell" tabIndex={-1} ref={shell}>
        <Navigation activeSection={activeSection} lightTheme={lightTheme} onThemeToggle={() => setLightTheme(value => !value)} />
        <Hero />
        <TechnologyStrip />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contributions />
        <Credentials />
        <Contact />
        <Footer />
      </main>
      {activeSection !== 'contact' && (
        <a className="button button-primary message-tab" href="#contact">
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM7 9h10M7 13h6" />
          </svg>
          Message me
        </a>
      )}
      <a className="button floating-top" href="#top" hidden={!showBackToTop || activeSection === 'contact'}>
        Back to top <span aria-hidden="true">↑</span>
      </a>
    </div>
  );
}
