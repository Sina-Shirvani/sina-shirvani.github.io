// Decorative sketches. Names and evidence stay in the adjacent HTML.
const drawings = {
  routing: [
    'M11 35 32 21h62l18 14v24H11ZM11 35h101M23 42h42v10H23ZM30 42v10m7-10v10m7-10v10m7-10v10m7-10v10M89 47h3m6 0h3',
    'M42 47C24 80 2 53 4 26Q5 9 23 9h13m-6-5 6 5-6 5M87 58q3 16 20 14',
  ],
  firewall: [
    'M13 18h69v45H13ZM13 33h69M13 48h57M35 18v15m25-15v15M23 33v15m25-15v15M35 48v15',
    'M91 22q8 7 23 9 0 29-23 40-23-11-23-40 15-2 23-9ZM81 46l7 7 13-16',
  ],
  recovery: [
    'M9 25 27 12h54l11 13v19H9ZM9 25h83M9 47h83v19H9ZM18 32h27m-27 5h18m-18 17h27m-27 5h18',
    'M109 38a20 20 0 1 0 2 21M109 26v12H97M93 38v11l7 4',
  ],
  monitoring: [
    'M11 9h96v49H11ZM48 58v10m20-10v10M34 69h48M11 48h96',
    'M19 35h14l7-9 9 16 10-26 7 19h9l7-11 6 11h11',
  ],
  vpn: [
    'M8 41a18 18 0 1 1 33 10L27 65 8 41ZM79 41a18 18 0 1 1 33 10L98 65 79 41ZM25 32a6 6 0 1 0 1 0M96 32a6 6 0 1 0 1 0',
    'M42 43h37M52 33v-5a9 9 0 0 1 18 0v5M48 33h26v21H48ZM61 40v6',
  ],
  identity: [
    'M17 22h80v46H17ZM52 22V10h11v12M44 29h27M42 36a6 6 0 1 0 1 0M30 59q11-18 24 0M64 41h20m-20 8h13',
    'M83 58a14 14 0 1 1 28 0 14 14 0 1 1-28 0M90 58l5 5 10-11',
  ],
  campus: [
    'M5 65h110M9 65V39h24v26M44 65V25h31v40M87 65V39h24v26M15 47h12m-12 7h12M51 33h17m-17 8h17m-17 8h17M93 47h12m-12 7h12M56 65V55h8v10',
    'M21 33V14h78v19M59 14v7M54 14a5 5 0 1 1 10 0 5 5 0 1 1-10 0M17 29l4 4 4-4m70 0 4 4 4-4',
  ],
  capstone: [
    'M7 7h106v19H7ZM7 54h106v19H7ZM16 13h8v7h-8Zm20 0h8v7h-8Zm20 0h8v7h-8Zm20 0h8v7h-8Zm20 0h8v7h-8ZM16 60h8v7h-8Zm20 0h8v7h-8Zm20 0h8v7h-8Zm20 0h8v7h-8Zm20 0h8v7h-8Z',
    'M20 17C20 46 80 26 80 63M60 17C60 45 20 39 20 63M100 17C100 49 60 27 60 63',
  ],
  automation: [
    'M6 10h73v56H6ZM6 22h73M13 16h1m6 0h1m6 0h1M17 31h22m-22 25h29M87 29h26v36H87ZM87 41h26m-26 12h26M93 35h2m-2 12h2m-2 12h2',
    'M16 40h6m-3-3v6M29 40h31M16 49h6m7 0h23M65 45h26m-5-5 5 5-5 5',
  ],
};

export function Sketch({ name }) {
  const [outline, accent] = drawings[name];
  return (
    <svg className="sketch" viewBox="0 0 120 80" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={outline} />
      <path className="sketch-accent" d={accent} />
    </svg>
  );
}
