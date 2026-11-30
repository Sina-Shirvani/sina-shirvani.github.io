import React from 'react';
import { CampusTopology } from './campus-topology.jsx';
import { LabLibrary } from "./lab-library.jsx";

const liveTopologyUrl = 'https://network-topology.plaingrid-it.workers.dev/';

export function Projects() {
  return (
    <section id="labs" className="labs section-wrap section-block">
      <div className="section-heading">
        <div className="section-label">
          <span>{"04"}</span>
          <p>{"SELECTED PROJECTS & LABS"}</p>
        </div>
        <div>
          <h2>{"Practice environments for "}<br />{"safe, repeatable change."}</h2>
          <p>{"Cisco Packet Tracer simulations and a local automation lab for generating switch configurations."}</p>
        </div>
      </div>
      <div className="project-list">
        <article className="project-card project-cyan">
          <div className="project-id">{"LAB / 01"}</div>
          <div className="project-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cable" aria-hidden="true">
              <path d="M17 19a1 1 0 0 1-1-1v-2a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1z" />
              <path d="M17 21v-2" />
              <path d="M19 14V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V10" />
              <path d="M21 21v-2" />
              <path d="M3 5V3" />
              <path d="M4 10a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2z" />
              <path d="M7 5V3" />
            </svg>
          </div>
          <div className="project-main">
            <h3>{"Enterprise large-scale network simulation"}</h3>
            <p>{"A campus network lab covering VLAN architecture, 802.1Q, STP, EtherChannel, HSRP, IPv4/IPv6, DHCP, DNS, NAT/PAT, OSPF, EIGRP, BGP, MPLS L3VPN, VoIP, QoS, Wi-Fi, firewall/DMZ, and WAN failover."}</p>
            <p className="project-evidence">{"Design evidence: the repository maps a dual-edge, dual-core campus, branch links, and a disaster recovery site. Its routing plan identifies intended eBGP, OSPF, and EIGRP paths. End-to-end failover remains unverified in the published evidence."}</p>
            <div className="project-stack">
              <span>{"Cisco Packet Tracer"}</span>
              <span>{"Campus LAN"}</span>
              <span>{"MPLS / VRF"}</span>
              <span>{"BGP / OSPF"}</span>
            </div>
            <a className="project-link" href="https://github.com/Sina-Shirvani/Enterprise-networking" aria-label="View project: Enterprise large-scale network simulation on GitHub" target="_blank" rel="noreferrer">{"View project "}<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link" aria-hidden="true">
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg></a>
          </div>
          <div className="project-outcome"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>{"Documented campus and WAN topology"}</div>
          <div className="topology-preview">
            <CampusTopology />
            <a className="button button-primary" href={liveTopologyUrl} target="_blank" rel="noreferrer">Open interactive topology</a>
          </div>
          <details className="case-study">
            <summary>{"Explore the topology and read the case study"}</summary>
            <h4>{"Objective and architecture"}</h4>
            <p>{"Model a campus and multi-site WAN with redundant paths and separate user, voice, server, wireless, and DMZ traffic. The documented design connects dual ISP edges to paired campus cores and sketches provider connectivity to two branches and a disaster recovery site."}</p>
            <h4>{"Configuration approach and segmentation"}</h4>
            <p>{"The design uses EtherChannel between campus tiers, with separate data and voice VLANs at the access edge. It plans eBGP at the ISP edge, OSPF in the campus and on one branch path, and EIGRP on the other branch path. The satellite backup is a Packet Tracer WAN emulation. The repository provides a .pkt simulation and design notes."}</p>
            <h4>{"Troubleshooting and validation plan"}</h4>
            <p>{"Start at the access port with VLAN and trunk checks, then inspect EtherChannel state and the gateway. Check protocol neighbors and routes before tracing campus-to-branch traffic. Run link and gateway failures separately, recording reachability and route changes before, during, and after each event."}</p>
            <h4>{"Evidence and lesson"}</h4>
            <p>{"The published artifacts establish the topology and intended routing boundaries. Standalone CLI configurations, routing output, connectivity results, and failover captures were unavailable for this simulation. A redundant drawing establishes the design. Recovery requires its own recorded test."}</p>
          </details>
        </article>
        <article className="project-card project-violet">
          <div className="project-id">{"LAB / 02"}</div>
          <div className="project-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml" aria-hidden="true">
              <path d="m18 16 4-4-4-4" />
              <path d="m6 8-4 4 4 4" />
              <path d="m14.5 4-5 16" />
            </svg>
          </div>
          <div className="project-main">
            <h3>{"Enterprise network design & automation capstone"}</h3>
            <p>{"A staged Cisco Packet Tracer capstone focused on repeatable deployment, validation, resiliency, and automation practice with the Packet Tracer JavaScript scripting API."}</p>
            <p className="project-evidence">{"Supporting lab evidence: a companion "}<a className="text-link" href="https://github.com/Sina-Shirvani/Networking-Labs/tree/main/packet-tracer/07-first-hop-redundancy">{"LACP exercise"}</a>{" captures an active Layer 2 port-channel with two bundled interfaces on each switch. HSRP failover and automation results remain unverified in the published evidence."}</p>
            <div className="project-stack">
              <span>{"Packet Tracer"}</span>
              <span>{"JavaScript"}</span>
              <span>{"Validation"}</span>
              <span>{"Resiliency"}</span>
            </div>
            <a className="project-link" href="https://github.com/Sina-Shirvani/Networking-Labs" aria-label="View project: Enterprise network design and automation capstone on GitHub" target="_blank" rel="noreferrer">{"View project "}<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link" aria-hidden="true">
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg></a>
          </div>
          <div className="project-outcome"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg>{"Captured LACP bundle state"}</div>
          <details className="case-study capstone-case-study">
            <summary>{"Read the enterprise capstone case study"}</summary>
            <h4>{"Objective and architecture"}</h4>
            <p>{"Build a repeatable multi-site Packet Tracer network for headquarters, a data center, three branches, and a remote office. The design pairs core and edge devices, uses OSPF area 0 as the backbone and areas 20 and 31–34 for sites, and separates corporate, guest, management, and DMZ traffic."}</p>
            <figure className="live-topology">
              <figcaption>
                <strong>Live capstone topology</strong>
                <a href={liveTopologyUrl} target="_blank" rel="noreferrer">{liveTopologyUrl}</a>
              </figcaption>
              <iframe src={liveTopologyUrl} title="Live interactive capstone network topology" loading="lazy" />
            </figure>
            <h4>{"Configuration and automation"}</h4>
            <p>{"The repository supplies staged Packet Tracer File Script Module JavaScript. The stages split topology creation and configuration into smaller runs to reduce load on the simulator. The source defines HSRP gateways, LACP trunks, multi-area OSPF, DHCP relay, and ACL and NAT controls."}</p>
            <pre tabIndex="0">
              <code>{"switchport mode trunk\nswitchport trunk native vlan 998\nswitchport trunk allowed vlan 10,20,30,40,45,50,55,60,70,75,80,90,100,110,130,140,998,999"}</code>
            </pre>
            <p>{"This excerpt is from the "}<a href="https://github.com/Sina-Shirvani/Networking-Labs/tree/b09aa7995f57d6ac4049a5da2746289734604007/packet-tracer/15-enterprise-capstone/automation">{"capstone automation source"}</a>{". The trunk explicitly selects permitted VLANs and uses VLAN 998 as its native VLAN. ACL and guest isolation behavior still require allowed- and denied-path tests."}</p>
            <h4>{"Observed results from companion labs"}</h4>
            <p>{"Captured switching output. Both switches show an in-use Layer 2 port-channel and two bundled ports."}</p>
            <p>{"Captured connectivity and translation evidence. PC20 reached the simulated external HTTP server, and the NAT table showed two inside clients sharing the outside address through distinct TCP ports."}</p>
            <h4>{"Troubleshooting and next validation"}</h4>
            <p>{"Check VLAN membership, trunk allowances, and bundle state before inspecting HSRP roles, OSPF neighbors, and routes. Then verify application access and negative ACL cases. For failover, remove one member link, gateway, or WAN path per run and record the before-and-after CLI and client connectivity."}</p>
            <h4>{"Lessons and limits"}</h4>
            <p>{"The companion captures demonstrate LACP bundle state and an HTTP/PAT path in simulation. Capstone OSPF output, HSRP or WAN failover results, and automation execution results were unavailable. Verify each layer separately so an application success can be traced to the intended configuration."}</p>
          </details>
        </article>
        <article className="project-card project-cyan" id="terraform-ansible-lab">
          <div className="project-id">{"LAB / 03"}</div>
          <div className="project-icon" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-square-terminal" aria-hidden="true">
              <path d="m7 11 2-2-2-2" />
              <path d="M11 13h4" />
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
            </svg>
          </div>
          <div className="project-main">
            <h3>{"Terraform & Ansible switch automation"}</h3>
            <p>{"Built a local workflow in Debian on Termux for two simulated access switches and a core switch. Terraform exports their applied management IPs as JSON, and Ansible uses one Jinja2 template to render IOS-style VLAN and management configurations."}</p>
            <p className="project-evidence">Verified that changing one management IP produced <mark className="metric-chip">one Terraform resource update</mark> and a <mark className="metric-chip">one-line diff</mark> in the matching switch config.</p>
            <div className="project-stack">
              <span>{"Terraform"}</span>
              <span>{"Ansible"}</span>
              <span>{"Jinja2"}</span>
              <span>{"Termux"}</span>
            </div>
            <a className="project-link" href="https://github.com/Sina-Shirvani/termux-ansible-lab/tree/variable-and-jinja-template" aria-label="View project: Terraform and Ansible switch automation on GitHub" target="_blank" rel="noreferrer">{"View project "}<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-external-link" aria-hidden="true">
                <path d="M15 3h6v6" />
                <path d="M10 14 21 3" />
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              </svg></a>
          </div>
          <div className="project-outcome"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-check" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="m9 12 2 2 4-4" />
            </svg><span><mark className="metric-chip">Zero changes</mark> on repeat Ansible run</span></div>
        </article>
      </div>
      <div className="case-study">
        <h3>{"Packet Tracer project library"}</h3>
        <p><a className="text-link" href="https://github.com/Sina-Shirvani/Networking-Labs/tree/main/packet-tracer">{"Browse the Packet Tracer collection"}</a>{" · "}<a className="text-link" href="https://github.com/Sina-Shirvani/Networking-Labs">{"Open the Networking Labs repository"}</a></p>
      </div>
      <LabLibrary />
    </section>
  );
}
