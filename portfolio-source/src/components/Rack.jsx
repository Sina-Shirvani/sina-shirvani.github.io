import React, { useState } from 'react';

const layers = [
  { id: 'edge', label: 'MikroTik edge', x: 10, y: 58, line: 'M94 72Q112 96 149 99l-10-7m10 7-12 4' },
  { id: 'core', label: 'L3 core A/B', x: 415, y: 77, line: 'M480 91q3 68-57 89l10-11m-10 11 15 1' },
  { id: 'esxi', label: 'ESXi host 1', x: 8, y: 374, line: 'M86 347q5-53 67-83l-8 11m8-11-14 1' },
  { id: 'san', label: 'SAN / NAS', x: 414, y: 379, line: 'M473 346q-6-26-65-29l14-5m-14 5 11 8' },
];

const pulseDuration = '380ms';
const cables = [
  'M151 121C71 97 76 181 157 190',
  'M291 161C368 185 340 243 269 222',
  'M191 199C55 156 26 248 157 258',
  'M285 294C354 319 335 380 243 349',
];

function Chassis({ index }) {
  const ports = index === 0 ? 6 : index === 1 ? 12 : 4;
  return (
    <g transform={`translate(128 ${42 + index * 67})`}>
      <path className="rack-top" d="M0 51 92 0 304 56 210 111Z" />
      <path className="rack-wall" d="M210 111 304 56v44l-94 55Z" />
      <path className="rack-front" d="M0 51 210 111v44L0 95Z" />
      <g transform="matrix(1 .285 0 1 0 51)">
        {Array.from({ length: ports }, (_, j) => (
          <g key={j} transform={`translate(${12 + j * 168 / ports} 12)`}>
            <rect width={168 / ports - 5} height="19" rx="2" className="rack-wall" />
            {index > 1 && <path d="M5 5h26M5 10h26M5 15h8" opacity=".65" />}
          </g>
        ))}
        <circle cx="190" cy="20" r="4" fill="currentColor" />
      </g>
      {Array.from({length: 8}, (_, j) => <path key={j} d={`M${232+j*7} ${111-j*4}v18`} />)}
      {!index && <path d="M102 43l92 26m-56-2 22-15m-44-15-14 6 7 10m77 6 8 10-14 5" strokeWidth="3" />}
    </g>
  );
}

// The illustration is a shortcut to the existing diagram, which owns the role descriptions.
export function Rack({ diagram }) {
  const [active, setActive] = useState(null);
  const pulses = React.useRef([]);
  function highlight(index) {
    setActive(layers[index].id);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const animation of pulses.current[index].children) animation.beginElement();
  }

  function inspect(id) {
    const node = diagram.current.querySelector(`[data-node-id="${id}"]`);
    node.focus({ preventScroll: true });
    // Preserve the role explanation below the map in the same viewport.
    const figure = node.closest('figure');
    const available = window.innerHeight - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
    if (available >= figure.offsetHeight) figure.scrollIntoView({ block: 'center' });
    else node.scrollIntoView({ block: 'start' });
  }
  return (
    <figure className="rack">
      <svg viewBox="0 0 560 425" role="group" aria-label="Network equipment. Select a device to inspect it in the topology." fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
        {[3,2,1,0].map(index => <Chassis key={index} index={index} />)}
        {layers.map((layer, index) => {
          const { id, label, x, y, line } = layer;
          return (
            <g key={id}
              className="rack-layer" data-lit={active === id || undefined}
              onMouseEnter={() => highlight(index)} onMouseLeave={() => setActive(null)}
              onFocus={() => highlight(index)} onBlur={() => setActive(null)}
              onClick={() => inspect(id)}
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  inspect(id);
                }
              }}>
              <path transform={`translate(128 ${42 + index * 67})`} className="rack-hit" d="M0 51 210 111 304 56v44l-94 55L0 95Z" fill="transparent" stroke="none" />
              <path className="rack-arrow" d={line} />
              <g role="button" tabIndex={0} aria-label={`Inspect ${label}`}>
                <rect x={x} y={y - 32} width="145" height="48" fill="transparent" stroke="none" />
                <text x={x} y={y} fill="currentColor" stroke="none">{label}</text>
              </g>
            </g>
          );
        })}
        <g pointerEvents="none" strokeWidth="5" className="rack-cables">
          {cables.map((path, i) => (
            <React.Fragment key={path}>
              <path d={path} stroke={i === 2 ? 'var(--foreground)' : 'currentColor'} />
              <circle r="6" className="rack-packet" opacity="0" ref={el => { pulses.current[i] = el; }}>
                <animateMotion path={path} dur={pulseDuration} begin="indefinite" />
                <animate attributeName="opacity" values="0;1;1;0" dur={pulseDuration} begin="indefinite" />
              </circle>
            </React.Fragment>
          ))}
        </g>
      </svg>
      <figcaption>Illustrative diagram</figcaption>
    </figure>
  );
}
