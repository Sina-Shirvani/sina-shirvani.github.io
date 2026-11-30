import React, { useState } from 'react';
import labs from './labs.json';

const topics = {
  Routing: ['01', '02', '03', '06', '07'],
  Switching: ['07', '08', '09', '10', '11', '12'],
  Services: ['04', '05', '14'],
  'Layer 2 Security': ['09', '10', '11', '12'],
  Capstone: ['15'],
};

const labId = lab => lab.url.split('/').at(-1).slice(0, 2);
const evidence = { '05': 'HTTP/NAT capture', '07': 'LACP capture' };
const descriptions = { '14': 'Home wireless network simulation.', '15': 'Enterprise network design capstone.' };

export function LabLibrary() {
  const [topic, setTopic] = useState('All');
  const visibleLabs = topic === 'All'
    ? labs
    : labs.filter(lab => topics[topic].includes(labId(lab)));

  return (
    <details className="lab-library">
      <summary>Browse all {labs.length} Packet Tracer labs <span aria-hidden="true">+</span></summary>
      <div className="lab-toolbar">
        <fieldset className="lab-filters">
          <legend>Filter by topic</legend>
          {['All', ...Object.keys(topics)].map(label => (
            <label className="lab-filter" key={label}>
              <input type="radio" name="lab-topic" value={label}
                checked={topic === label} onChange={() => setTopic(label)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <p className="lab-count" role="status">{visibleLabs.length} of {labs.length} labs</p>
      </div>
      <div className="packet-tracer-grid">
        {visibleLabs.map(lab => {
          const { title, description, url } = lab;
          const id = labId(lab);
          return (
          <article key={url} className="packet-tracer-card">
            <h4>{title}</h4>
            <p>{description ?? descriptions[id]}</p>
            <p className="lab-status">{evidence[id] ?? 'Documented in repo'}</p>
            <a className="text-link" href={url} aria-label={`View project on GitHub: ${title}`}>
              View project on GitHub
            </a>
          </article>
          );
        })}
      </div>
    </details>
  );
}
