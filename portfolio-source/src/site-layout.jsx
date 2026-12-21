import { Rack } from './components/Rack.jsx';
import React from 'react';
import { Button } from './components/Button.jsx';
import { NetworkHero } from './components/NetworkHero.jsx';
import { CareerSignal } from './components/CareerSignal.jsx';
const navigation = [['about', 'About'], ['skills', 'Expertise'], ['experience', 'Experience'], ['labs', 'Projects'], ['contact', 'Contact']];

export function Navigation({ activeSection, lightTheme, onThemeToggle }) {
  function renderLinks(mobile = false) {
    return navigation.map(([id, label]) => (
      <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>
        {mobile && id === 'skills' ? 'Skills' : label}
      </a>
    ));
  }
  return (
    <nav className="site-nav" aria-label="Primary navigation">
      <div className="nav-inner">
        <a className="brand" href="#top" aria-label="AHMAD//NETOPS, back to top">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>AHMAD//NETOPS</span>
        </a>
        <div className="desktop-links">
          {renderLinks()}
        </div>
        <details className="mobile-menu">
          <summary>{"Menu"}</summary>
          <div className="mobile-menu-links">
            {renderLinks(true)}
          </div>
        </details>
        <a className="availability" href="#contact" aria-label="Contact — Open to opportunities">
          <span className="status-dot" aria-hidden="true" />
          <span className="availability-desktop">{"Open to opportunities"}</span>
          <span className="availability-mobile">{"Contact"}</span>
        </a>
        {activeSection !== 'contact' && (
          <a className="button button-primary message-tab" href="#contact">
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
              <path d="M5 3h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2ZM7 9h10M7 13h6" />
            </svg>
            Message me
          </a>
        )}
        <button className="theme-toggle" type="button" aria-label="Light mode" aria-pressed={lightTheme} onClick={onThemeToggle}>
          <span aria-hidden="true">{lightTheme ? '☾' : '☀'}</span>
        </button>
      </div>
    </nav>
  );
}

export function Hero() {
  const diagram = React.useRef(null);
  return (
    <section id="portfolio-content" className="hero section-wrap" tabIndex="-1" aria-labelledby="hero-title">
      <div className="hero-intro">
      <div className="hero-identity">
        <div className="eyebrow reveal reveal-1"><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-terminal" aria-hidden="true">
            <path d="m7 11 2-2-2-2" />
            <path d="M11 13h4" />
            <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          </svg>{"NETWORK & SYSTEMS ENGINEER"}</div>
        <h1 id="hero-title" className="reveal reveal-2">{"Ahmad (Sina)"}<span>{"Shirvani."}</span></h1>
      </div>
      <div className="hero-copy">
        <p className="hero-lede reveal reveal-3">{"I keep production and multi-site networks running. My work spans Cisco and MikroTik networking, Windows Server, VMware, and infrastructure monitoring."}</p>
        <div className="hero-actions reveal reveal-4">
          <Button href="#labs">{"View Projects "}<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-down-right" aria-hidden="true">
              <path d="m7 7 10 10" />
              <path d="M17 7v10H7" />
            </svg></Button>
          <Button variant="secondary" href="mailto:ahmad.shirvani.1992@gmail.com">{"Email me "}<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg></Button>
          <Button variant="secondary" href="./Ahmad-Shirvani-Master-Resume.pdf" download>{"Download Résumé (PDF)"}</Button>
          <a className="text-link" href="#experience">{"View experience"}</a>
        </div>
        <div className="location-line reveal reveal-4">
          <span className="location-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin" aria-hidden="true">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{"Yerevan, Armenia"}</span>
          </span>
          <span className="location-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-earth" aria-hidden="true">
            <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54" />
            <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" />
            <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" />
            <circle cx="12" cy="12" r="10" />
          </svg>
          <span>{"On-site · Hybrid · Remote"}</span>
          </span>
        </div>
      </div>
        <Rack diagram={diagram} />
      </div>
      <CareerSignal />
      <div ref={diagram} className="diagram-wrap"><NetworkHero /></div>
    </section>
  );
}

export function TechnologyStrip() {
  return (
    <div className="signal-strip" aria-label="Core technology areas">
      <div className="signal-track">
        <span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-network" aria-hidden="true">
            <rect x="16" y="16" width="6" height="6" rx="1" />
            <rect x="2" y="16" width="6" height="6" rx="1" />
            <rect x="9" y="2" width="6" height="6" rx="1" />
            <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
            <path d="M12 12V8" />
          </svg>{"CISCO / MIKROTIK"}</span>
        <span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check" aria-hidden="true">
            <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
            <path d="m9 12 2 2 4-4" />
          </svg>{"FORTIGATE"}</span>
        <span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-server-cog" aria-hidden="true">
            <path d="m10.852 14.772-.383.923" />
            <path d="M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923" />
            <path d="m13.148 9.228.383-.923" />
            <path d="m13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544" />
            <path d="m14.772 10.852.923-.383" />
            <path d="m14.772 13.148.923.383" />
            <path d="M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5" />
            <path d="M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5" />
            <path d="M6 18h.01" />
            <path d="M6 6h.01" />
            <path d="m9.228 10.852-.923-.383" />
            <path d="m9.228 13.148-.923.383" />
          </svg>{"WINDOWS SERVER"}</span>
        <span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-boxes" aria-hidden="true">
            <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
            <path d="m7 16.5-4.74-2.85" />
            <path d="m7 16.5 5-3" />
            <path d="M7 16.5v5.17" />
            <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
            <path d="m17 16.5-5-3" />
            <path d="m17 16.5 4.74-2.85" />
            <path d="M17 16.5v5.17" />
            <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
            <path d="M12 8 7.26 5.15" />
            <path d="m12 8 4.74-2.85" />
            <path d="M12 13.5V8" />
          </svg>{"VMWARE"}</span>
        <span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-radar" aria-hidden="true">
            <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
            <path d="M4 6h.01" />
            <path d="M2.29 9.62A10 10 0 1 0 21.31 8.35" />
            <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" />
            <path d="M12 18h.01" />
            <path d="M17.99 11.66A6 6 0 0 1 15.77 16.67" />
            <circle cx="12" cy="12" r="2" />
            <path d="m13.41 10.59 5.66-5.66" />
          </svg>{"ZABBIX / PRTG"}</span>
        <span><svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-database" aria-hidden="true">
            <ellipse cx="12" cy="5" rx="9" ry="3" />
            <path d="M3 5V19A9 3 0 0 0 21 19V5" />
            <path d="M3 12A9 3 0 0 0 21 12" />
          </svg>{"VEEAM / SAN / NAS"}</span>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="section-wrap footer-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>Ahmad Shirvani</span>
        </a>
        <p>{"Ahmad (Sina) Shirvani · Network & Systems Engineer"}</p>
        <a href="#top" className="back-top">{"Back to top "}<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-down-right" aria-hidden="true">
            <path d="m7 7 10 10" />
            <path d="M17 7v10H7" />
          </svg></a>
      </div>
    </footer>
  );
}
