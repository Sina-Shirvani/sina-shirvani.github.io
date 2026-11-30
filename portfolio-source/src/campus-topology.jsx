import { useState } from 'react';

const layers = [
  {
    id: 'isp',
    label: 'ISP links',
    nodes: ['ISP 1', 'ISP 2'],
    description: 'The two providers represent separate paths to the internet. The design places external BGP at the provider-facing edge.',
  },
  {
    id: 'edge',
    label: 'Edge routers',
    nodes: ['Edge 1', 'Edge 2'],
    description: 'The paired routers connect the campus to the providers. This is where traffic crosses between the campus and external networks.',
  },
  {
    id: 'core',
    label: 'Campus core',
    nodes: ['Core 1', 'Core 2'],
    description: 'The paired core devices form the campus backbone. The design uses OSPF inside the campus and EtherChannel between campus tiers.',
  },
];

export function CampusTopology() {
  const [selectedId, setSelectedId] = useState('edge');
  const selected = layers.find(layer => layer.id === selectedId);

  return (
    <figure className="campus-topology">
      <div className="topology-body">
        <fieldset className="topology-map">
          <legend>Campus backbone</legend>
          {layers.map(({ id, label, nodes }) => (
            <label className="topology-layer" key={id}>
              <input
                type="radio"
                name="campus-layer"
                value={id}
                checked={selectedId === id}
                onChange={() => setSelectedId(id)}
              />
              <span className="topology-row">
                <span className="topology-label">{label}</span>
                <span className="topology-nodes" aria-hidden="true">
                  <span>{nodes[0]}</span>
                  <span>{nodes[1]}</span>
                </span>
              </span>
            </label>
          ))}
        </fieldset>
        <div className="topology-explanation" aria-live="polite" aria-atomic="true">
          <h5>{selected.label}</h5>
          <p>{selected.description}</p>
        </div>
      </div>
      <figcaption>
        Simplified view of the documented design.
        {' '}<a href="https://github.com/Sina-Shirvani/Enterprise-networking/blob/fd581807cafeb53ab88796df8b7a7f8031cab8d3/README.md">Read the full campus and WAN design</a>.
      </figcaption>
    </figure>
  );
}
