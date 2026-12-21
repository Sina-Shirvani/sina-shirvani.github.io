import { useEffect, useRef, useState } from 'react';

const stats = [
  ['Network availability', 99.5, '%'],
  ['Endpoints supported', 180, ''],
  ['Tickets handled', 2000, '+'],
  ['User accounts administered', 300, '+'],
];

const countFormat = new Intl.NumberFormat('en-US');
const terminalLine = 'verify --continuity --recovery';

export function CareerSignal() {
  const panel = useRef(null);
  const [progress, setProgress] = useState(1);
  const [typed, setTyped] = useState(terminalLine);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    let frame;
    let start;
    function tick(now) {
      start ??= now;
      const ratio = Math.min((now - start) / 350, 1);
      setProgress(ratio);
      setTyped(terminalLine.slice(0, Math.ceil(ratio * terminalLine.length)));
      if (ratio < 1) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      frame = requestAnimationFrame(tick);
    });
    function finish() {
      if (!preference.matches) return;
      observer.disconnect();
      cancelAnimationFrame(frame);
      setProgress(1);
      setTyped(terminalLine);
    }
    observer.observe(panel.current);
    preference.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener('change', finish);
    };
  }, []);

  return (
    <section className="career-signal" aria-labelledby="career-signal-title" ref={panel}>
      <p className="eyebrow">CAREER SIGNAL</p>
      <h2 id="career-signal-title">Production operations, measured.</h2>
      <dl className="career-stats">
        {stats.map(([label, value, suffix]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd><span aria-hidden="true">{countFormat.format(Number((value * progress).toFixed(value % 1 ? 1 : 0)))}{suffix}</span><span className="career-sr">{countFormat.format(value)}{suffix}</span></dd>
          </div>
        ))}
      </dl>
      <p className="career-terminal"><span>ops@ahmad:~$ </span><span aria-hidden="true">{typed}</span><span className="career-sr">{terminalLine}</span></p>
    </section>
  );
}
