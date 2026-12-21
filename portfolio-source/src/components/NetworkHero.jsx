import { useEffect, useId, useRef, useState } from 'react';
import styles from './NetworkHero.module.css';

const width = 400;
const height = 576;

const nodes = [
  ["isp",1,0,"Internet / ISP","Upstream connectivity for the WAN edge.","cloud"],
  ["edge",0,1,"MikroTik edge","Primary WAN router for upstream routes.","network"],
  ["vpn",1,1,"VPN gateway","Terminates encrypted remote and site-to-site tunnels.","shield"],
  ["standby",2,1,"Backup router","Provides an alternate upstream path.","network"],
  ["firewall",0,2,"Firewall","Enforces policy between network zones.","shield"],
  ["core",1,2,"L3 core A/B","Redundant core handles inter-VLAN routing.","network"],
  ["ips",2,2,"IPS","Inspects traffic for known malicious patterns.","shield"],
  ["sw1",0,3,"PoE+ switch","Supplies power and VLAN access to edge devices.","network"],
  ["adc",1,3,"Load balancer","An F5-style ADC distributes requests to healthy application targets.","network"],
  ["sw2",2,3,"Stack switch","Provides redundant uplinks via trunking and LACP.","network"],
  ["esxi",0,4,"ESXi host 1","Runs virtual workloads on the first cluster node.","server"],
  ["esxi2",1,4,"ESXi host 2","Second cluster node with redundant 10 GbE uplinks.","server"],
  ["dmz",2,4,"DMZ web server","Hosts web services in a segmented network zone.","server"],
  ["dns",0,5,"AD / DNS","Provides directory services and internal name resolution.","server"],
  ["app",1,5,"App server","Runs application workloads behind the load balancer.","server"],
  ["db",2,5,"DB cluster","Active-passive database pair supports service recovery.","storage"],
  ["san",0,6,"SAN / NAS","Shared storage for virtual workloads.","storage"],
  ["backup",1,6,"Veeam backup","Coordinates backup and recovery jobs.","server"],
  ["monitor",2,6,"Zabbix","Monitors infrastructure availability and performance.","server"],
  ["dr",1,7,"DR site","Secondary location for replicated recovery data.","cloud"],
].map(([id, column, row, label, detail, icon]) => ({
  id, label, detail, icon, x: 67 + column * 133, y: 36 + row * 72,
}));

const connections = [
  ['isp', 'edge'], ['isp', 'standby'], ['edge', 'vpn'], ['standby', 'vpn'],
  ['edge', 'firewall'], ['vpn', 'core'], ['standby', 'ips'], ['firewall', 'core'], ['ips', 'core'],
  ['core', 'sw1'], ['core', 'adc'], ['core', 'sw2'], ['sw2', 'dmz'],
  ['sw1', 'esxi'], ['sw2', 'esxi2'], ['adc', 'esxi2'],
  ['esxi', 'dns'], ['esxi2', 'app'], ['app', 'db'],
  ['dns', 'san'], ['app', 'backup'], ['db', 'monitor'], ['backup', 'dr'],
];

const nodeById = new Map(nodes.map(node => [node.id, node]));
function linkPath(from, to) {
  const a = nodeById.get(from);
  const b = nodeById.get(to);
  const middle = (a.y + b.y) / 2;
  return `M${a.x} ${a.y} V${middle} H${b.x} V${b.y}`;
}

const links = connections.map(([from, to]) => linkPath(from, to));

const icons = {
  cloud: 'M6 12a3 3 0 1 1 .4-6 4 4 0 0 1 7.4.7A2.7 2.7 0 1 1 14 12Z',
  network: 'M2 5h12v6H2zM5 8h1m2 0h1m2 0h1',
  shield: 'M8 2l5 2v4c0 3-3 5-5 6-2-1-5-3-5-6V4z',
  server: 'M3 2h10v12H3zM3 6h10M3 10h10M5 4h1m-1 4h1m-1 4h1',
  storage: 'M3 4c0-3 10-3 10 0s-10 3-10 0v8c0 3 10 3 10 0V4M3 8c0 3 10 3 10 0',
};

const packetDuration = '360ms';
const packetInterval = 900;

export function NetworkHero() {
  const figure = useRef(null);
  const svg = useRef(null);
  const titleId = useId();
  const [activeId, setActiveId] = useState(null);
  const active = nodes.find(node => node.id === activeId);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const diagram = svg.current;
    const packets = [...diagram.querySelectorAll('[data-packet]')];
    let timer;
    let visible = false;
    let nextPacket = 0;

    function pulsePackets() {
      for (const offset of [0, 7, 15]) {
        const packet = packets[(nextPacket + offset) % packets.length];
        packet.querySelector('animateMotion').beginElement();
        packet.querySelector('animate').beginElement();
      }
      nextPacket = (nextPacket + 1) % packets.length;
    }

    function updateAnimation() {
      clearInterval(timer);
      const running = visible && !document.hidden && !motion.matches;
      diagram.toggleAttribute('data-running', running);

      if (!running) {
        diagram.pauseAnimations();
        return;
      }

      diagram.unpauseAnimations();
      pulsePackets();
      timer = window.setInterval(pulsePackets, packetInterval);
    }

    const observer = new IntersectionObserver(entries => {
      // Rapid rack jumps can queue exit and re-entry in one callback.
      visible = entries[entries.length - 1].isIntersecting;
      updateAnimation();
    });

    diagram.pauseAnimations();
    observer.observe(diagram);
    motion.addEventListener('change', updateAnimation);
    document.addEventListener('visibilitychange', updateAnimation);

    return () => {
      clearInterval(timer);
      observer.disconnect();
      motion.removeEventListener('change', updateAnimation);
      document.removeEventListener('visibilitychange', updateAnimation);
    };
  }, []);

  useEffect(() => {
    if (!activeId) return;

    function dismissTooltip(event) {
      if (event.key === 'Escape') setActiveId(null);
    }

    document.addEventListener('keydown', dismissTooltip);
    return () => document.removeEventListener('keydown', dismissTooltip);
  }, [activeId]);

  return (
    <figure
      className={styles.topology}
      ref={figure}
      aria-labelledby={titleId}
      onMouseLeave={() => setActiveId(figure.current.contains(document.activeElement)
        ? document.activeElement.dataset.nodeId ?? null
        : null)}
    >
      <figcaption id={titleId} className={styles.caption}>
        Network topology <span>Illustrative diagram</span>
      </figcaption>
      <div className={styles.map}>
        <svg
          ref={svg}
          className={styles.links}
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {links.map(path => <path key={path} d={path} />)}
          <g className={styles.packets}>
            {links.map(path => (
              <circle key={path} data-packet r="4" opacity="0">
                <animateMotion path={path} dur={packetDuration} begin="indefinite" />
                <animate attributeName="opacity" values="0;1;1;0" dur={packetDuration} begin="indefinite" />
              </circle>
            ))}
          </g>
        </svg>
        {nodes.map(({ id, x, y, label, detail, icon }) => (
          <button
            key={id}
            type="button"
            className={styles.node}
            style={{ '--x': `${x / width * 100}%`, '--y': `${y / height * 100}%` }}
            aria-describedby={`${titleId}-${id}`}
            data-node-id={id}
            data-active={activeId === id || undefined}
            onMouseEnter={() => setActiveId(id)}
            onFocus={() => setActiveId(id)}
            onBlur={() => setActiveId(null)}
            onClick={() => setActiveId(id)}
          >
            <svg className={styles.icon} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d={icons[icon]} />
            </svg>
            {label}
            <span id={`${titleId}-${id}`} hidden>{detail}</span>
          </button>
        ))}
      </div>
      <div className={styles.tooltip} role={active ? 'tooltip' : undefined}>
        {active ? <><strong>{active.label}</strong> <span>{active.detail}</span></>
          : <span>Select a node to see its role.</span>}
      </div>
    </figure>
  );
}
