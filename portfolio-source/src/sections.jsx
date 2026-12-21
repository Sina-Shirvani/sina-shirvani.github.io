import React, { useEffect, useRef, useState } from 'react';
export function About() {
  return (
    <section id="about" className="about section-wrap section-block">
      <div className="section-label">
        <span>{"01"}</span>
        <p>{"PROFILE"}</p>
      </div>
      <div className="about-grid">
        <h2>{"Reliable infrastructure from the cable to the"}<span>{" application layer."}</span></h2>
        <div className="about-copy">
          <p>{"I am a Network Engineer with a systems administration background. I work across routing and switching, VPNs, firewall policy, virtualization, backup and recovery, monitoring, identity services, and end-user infrastructure."}</p>
          <p>{"I troubleshoot from evidence: isolate the symptom, trace the affected layer, validate routing and packet behavior, then change the configuration. I am currently targeting Network Engineering and Network Support roles in Armenia."}</p>
          <a href="#skills" className="text-link">{"Explore the technical stack "}<svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg></a>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="skills section-wrap section-block">
      <div className="section-heading">
        <div className="section-label">
          <span>{"02"}</span>
          <p>{"CORE SKILLS"}</p>
        </div>
        <div>
          <h2>{"Broad infrastructure depth. "}<br />{"Operational discipline."}</h2>
          <p>{"Technology grouped by the outcomes it supports: connectivity, security, continuity, and faster diagnosis."}</p>
        </div>
      </div>
      <div className="capability-grid" onPointerMove={positionSkillGlow}>
        <article className="capability-card">
          <div className="capability-top">
            <span className="capability-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-network" aria-hidden="true">
                <rect x="16" y="16" width="6" height="6" rx="1" />
                <rect x="2" y="16" width="6" height="6" rx="1" />
                <rect x="9" y="2" width="6" height="6" rx="1" />
                <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
                <path d="M12 12V8" />
              </svg>
            </span>
            <span className="card-number">{"01"}</span>
          </div>
          <h3>{"Routing, switching & WAN"}</h3>
          <p>{"Hands-on operations across production and multi-site networks, from Layer 2/3 fault isolation through dynamic routing, redundancy, and secure connectivity."}</p>
          <div className="tool-list" aria-label="Routing, switching & WAN technologies">
            <span>{"Cisco IOS / IOS-XE"}</span>
            <span>{"MikroTik"}</span>
            <span>{"BGP"}</span>
            <span>{"OSPF"}</span>
            <span>{"VLAN / STP"}</span>
            <span>{"HSRP / VRRP"}</span>
          </div>
        </article>
        <article className="capability-card">
          <div className="capability-top">
            <span className="capability-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check" aria-hidden="true">
                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            </span>
            <span className="card-number">{"02"}</span>
          </div>
          <h3>{"Security & network access"}</h3>
          <p>{"Practical firewall, segmentation, NAT, policy, and VPN administration focused on continuity, controlled access, and clear troubleshooting paths."}</p>
          <div className="tool-list" aria-label="Security & network access technologies">
            <span>{"FortiGate"}</span>
            <span>{"ACL / NAT"}</span>
            <span>{"Segmentation"}</span>
            <span>{"IPsec VPN"}</span>
            <span>{"Access control"}</span>
            <span>{"Remote access"}</span>
          </div>
        </article>
        <article className="capability-card">
          <div className="capability-top">
            <span className="capability-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-server-cog" aria-hidden="true">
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
              </svg>
            </span>
            <span className="card-number">{"03"}</span>
          </div>
          <h3>{"Systems, virtualization & recovery"}</h3>
          <p>{"Windows and virtual infrastructure administration with disciplined backup, restore readiness, lifecycle support, and end-user operations."}</p>
          <div className="tool-list" aria-label="Systems, virtualization & recovery technologies">
            <span>{"Windows Server"}</span>
            <span>{"Active Directory"}</span>
            <span>{"Microsoft 365"}</span>
            <span>{"VMware ESXi"}</span>
            <span>{"vCenter"}</span>
            <span>{"Veeam"}</span>
          </div>
        </article>
        <article className="capability-card">
          <div className="capability-top">
            <span className="capability-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml" aria-hidden="true">
                <path d="m18 16 4-4-4-4" />
                <path d="m6 8-4 4 4 4" />
                <path d="m14.5 4-5 16" />
              </svg>
            </span>
            <span className="card-number">{"04"}</span>
          </div>
          <h3>{"Monitoring & automation"}</h3>
          <p>{"Telemetry-driven incident response and repeatable administration using monitoring, log correlation, scripting, and documented runbooks."}</p>
          <div className="tool-list" aria-label="Monitoring & automation technologies">
            <span>{"Zabbix"}</span>
            <span>{"PRTG"}</span>
            <span>{"SNMP"}</span>
            <span>{"Packet capture"}</span>
            <span>{"Python"}</span>
            <span>{"Incident runbooks"}</span>
          </div>
        </article>
        <article className="capability-card">
          <h3>Network access, VPNs &amp; secure administration</h3>
          <div className="tool-list" aria-label="Network access and secure administration skills">
            <span>802.1X / RADIUS / MAB</span>
            <span>EAP-TLS vs. PEAP</span>
            <span>TACACS+ for device administration and command authorization</span>
            <span>IPsec (IKEv1 / IKEv2)</span>
            <span>WireGuard</span>
            <span>TLS / mTLS and PKI basics</span>
            <span>SSH key authentication</span>
          </div>
        </article>
        <article className="capability-card">
          <h3>Identity integration, SSO &amp; authentication hardening</h3>
          <div className="tool-list" aria-label="Identity integration and authentication hardening skills">
            <span>Kerberos / LDAP / LDAPS</span>
            <span>NTP synchronization and Kerberos clock skew</span>
            <span>OIDC / SAML for management and cloud SSO</span>
            <span>OAuth for delegated authorization</span>
            <span>Phasing out MS-CHAPv2 and NTLM</span>
          </div>
        </article>
      </div>
    </section>
  );
}

function positionSkillGlow(event) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.target.closest('.capability-card');
  if (!card) return;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--skill-glow-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--skill-glow-y', `${event.clientY - bounds.top}px`);
}

export function Experience() {
  const timeline = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-timeline-revealed', '');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -20% 0px' });

    for (const role of timeline.current.children) observer.observe(role);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="experience" className="experience work section-block">
      <div className="section-wrap">
        <div className="section-heading work-heading">
          <div className="section-label">
            <span>{"03"}</span>
            <p>{"PROFESSIONAL EXPERIENCE"}</p>
          </div>
          <div>
            <h2>{"Infrastructure experience since 2019 "}<br />{"across production, MSP, and NOC work."}</h2>
            <p>{"A progression from hands-on support and structured cabling to multi-site infrastructure ownership and escalation leadership."}</p>
          </div>
        </div>
        <div className="experience-list" ref={timeline}>
          <article className="experience-card">
            <div className="experience-meta">
              <span>{"01"}</span>
              <p>{"Dec 2025 — Sep 2026"}</p>
            </div>
            <div className="experience-body">
              <div className="experience-title">
                <div>
                  <h3>{"System and Network Administrator"}</h3>
                  <p>{"Noubaft Textile Co"}</p>
                </div>
                <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business" aria-hidden="true">
                    <path d="M12 12h.01" />
                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>{"On-site"}</span>
              </div>
              <details className="experience-disclosure" open>
                <summary>Role details</summary>
                <ul>
                  <li>Sustained <mark className="metric-chip">99.5%</mark> network availability across 180 endpoints by administering and troubleshooting Cisco IOS/IOS-XE and MikroTik LAN/WAN infrastructure using OSPF, BGP, VLANs, and inter-VLAN routing.</li>
                  <li>{"Increased resilience with EtherChannel/LACP, HSRP/VRRP, and redundant gateway and link configurations."}</li>
                  <li>{"Strengthened security through FortiGate administration, ACL/NAT, network segmentation, access controls, and IPsec site-to-site and remote-access VPN connectivity."}</li>
                  <li>Reduced virtualization downtime by <mark className="metric-chip">35%</mark> and recurring support tickets by <mark className="metric-chip">25%</mark> by improving VMware ESXi/vCenter, Veeam recovery workflows, Active Directory, Microsoft 365, and incident documentation.</li>
                  <li>{"Used Zabbix, PRTG, SNMP, packet captures, latency analysis, and structured Layer 2/3 troubleshooting to resolve incidents before SLA thresholds."}</li>
                </ul>
              </details>
            </div>
          </article>
          <article className="experience-card">
            <div className="experience-meta">
              <span>{"02"}</span>
              <p>{"May 2024 — Jan 2026"}</p>
            </div>
            <div className="experience-body">
              <div className="experience-title">
                <div>
                  <h3>{"System and Network Manager"}</h3>
                  <p>{"Electro Mizan Andisheh"}</p>
                </div>
                <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business" aria-hidden="true">
                    <path d="M12 12h.01" />
                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>{"Hybrid"}</span>
              </div>
              <details className="experience-disclosure" open>
                <summary>Role details</summary>
                <ul>
                  <li><mark className="metric-chip">2,000+</mark> tickets handled.</li>
                  <li>During a four-month NOC assignment within this role, performed routine server and service checks and had an assigned target of closing 20 mixed-work tickets per day.</li>
                  <li>{"Troubleshot routing, switching, VPN, DNS/DHCP, Windows, and macOS issues across client environments."}</li>
                  <li>{"Improved service reliability across eight recurring client sites through Cisco and MikroTik configuration, VLAN trunks, routing protocols, firewall policies, ACL/NAT, and secure site-to-site VPNs."}</li>
                  <li>{"Administered Active Directory and Microsoft 365 identity controls across multiple environments, streamlining provisioning and offboarding for 300+ user accounts."}</li>
                </ul>
              </details>
            </div>
          </article>
          <article className="experience-card">
            <div className="experience-meta">
              <span>{"03"}</span>
              <p>{"Jan 2024 — Mar 2024"}</p>
            </div>
            <div className="experience-body">
              <div className="experience-title">
                <div>
                  <h3>{"CCTV & Network Systems Technician"}</h3>
                  <p>{"Andishmandan Ararat"}</p>
                </div>
                <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business" aria-hidden="true">
                    <path d="M12 12h.01" />
                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>{"On-site contract"}</span>
              </div>
              <ul>
                <li>{"Sustained 97% VMS availability for 150+ IP cameras across eight-plus client sites through IP addressing, switching, VLAN segmentation, PoE connectivity, and NVR/DVR network integration."}</li>
                <li>Reduced system downtime by <mark className="metric-chip">25%</mark> through packet captures, connectivity testing, root-cause analysis, and on-site remediation of network and hardware faults.</li>
              </ul>
            </div>
          </article>
          <article className="experience-card">
            <div className="experience-meta">
              <span>{"04"}</span>
              <p>{"May 2021 — Oct 2022"}</p>
            </div>
            <div className="experience-body">
              <div className="experience-title">
                <div>
                  <h3>{"Information Communication Technology Administrator"}</h3>
                  <p>{"Almas Eapadana MSP Co"}</p>
                </div>
                <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business" aria-hidden="true">
                    <path d="M12 12h.01" />
                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>{"Hybrid contract"}</span>
              </div>
              <ul>
                <li>{"Sustained 98% infrastructure uptime for a factory client as the sole on-site MSP representative, managing servers, virtualization, routing and switching, monitoring, and incident response."}</li>
                <li>Cut data-loss incidents by <mark className="metric-chip">40%</mark> by strengthening backup and recovery operations, documenting recovery procedures, and coordinating incident response with the MSP engineering team.</li>
              </ul>
            </div>
          </article>
          <article className="experience-card">
            <div className="experience-meta">
              <span>{"05"}</span>
              <p>{"Jan 2019 — May 2021"}</p>
            </div>
            <div className="experience-body">
              <div className="experience-title">
                <div>
                  <h3>{"IT & Network Support Technician"}</h3>
                  <p>{"Ebtekar Soole Sepahan"}</p>
                </div>
                <span><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business" aria-hidden="true">
                    <path d="M12 12h.01" />
                    <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                    <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                    <rect width="20" height="14" x="2" y="6" rx="2" />
                  </svg>{"On-site"}</span>
              </div>
              <ul>
                <li>Improved network reliability by <mark className="metric-chip">30%</mark> across three sites through structured cabling, wireless infrastructure, VLAN segmentation, and switch/router configuration.</li>
                <li>Reduced average troubleshooting time by <mark className="metric-chip">35%</mark> by documenting network and telephony configurations and applying Layer 1 diagnostics, packet analysis, and structured vendor escalation.</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Contributions() {
  return (
    <section className="principles section-wrap section-block" aria-labelledby="contributions-title">
      <div className="section-heading">
        <div className="section-label">
          <span>{"05"}</span>
          <p>{"OPERATIONAL CONTRIBUTIONS"}</p>
        </div>
        <div>
          <h2 id="contributions-title">{"Make the change safer. "}<br />{"Leave the system clearer."}</h2>
        </div>
      </div>
      <div className="principle-grid">
        <article>
          <span>{"01"}</span>
          <h3>{"Deliver controlled change"}</h3>
          <p>{"Plan network refreshes, new-site deployments, switch and AP replacements, backups, validation, and rollback with the people affected by the work."}</p>
        </article>
        <article>
          <span>{"02"}</span>
          <h3>{"Strengthen recovery"}</h3>
          <p>{"Improve operational resilience through Veeam, SAN/NAS support, restore validation, endpoint protection, and controlled system maintenance."}</p>
        </article>
        <article>
          <span>{"03"}</span>
          <h3>{"Find the responsible layer"}</h3>
          <p>{"Work across infrastructure and application teams to isolate issues involving SQL/MySQL, Citrix, web applications, DNS, authentication, and connectivity."}</p>
        </article>
      </div>
      <div className="process-line" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}

export function Credentials() {
  return (
    <section id="credentials" className="credentials work section-block">
      <div className="section-wrap">
        <div className="section-heading work-heading">
          <div className="section-label">
            <span>{"06"}</span>
            <p>{"EDUCATION & TRAINING"}</p>
          </div>
          <div>
            <h2>{"Software foundations. "}<br />{"Infrastructure specialization."}</h2>
            <p>{"Formal education supported by practical, role-aligned training and continuous lab work."}</p>
          </div>
        </div>
        <div className="credential-grid">
          <article className="credential-card credential-education">
            <span className="credential-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap" aria-hidden="true">
                <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                <path d="M22 10v6" />
                <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
              </svg>
            </span>
            <p className="credential-kicker">{"EDUCATION"}</p>
            <h3>{"Bachelor of Science, Computer Software Engineering"}</h3>
            <p>{"Azad University"}</p>
            <div className="credential-divider" />
            <h3>{"Postgraduate Degree, Information Technology"}</h3>
            <p>{"Azad University (IAU)"}</p>
          </article>
          <article className="credential-card credential-training">
            <span className="credential-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award" aria-hidden="true">
                <path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" />
                <circle cx="12" cy="8" r="6" />
              </svg>
            </span>
            <p className="credential-kicker">{"PROFESSIONAL TRAINING"}</p>
            <ul>
              <li>{"Putting ITIL® into Practice: Problem Management Techniques — NASBA / LinkedIn Learning, Oct 2026"}</li>
              <li>{"Microsoft Windows Server Hybrid Administrator (AZ-802) Cert Prep — LinkedIn Learning, Oct 2026"}</li>
              <li>{"VMware vSphere 7 Foundations Essential Training — LinkedIn Learning, Oct 2026"}</li>
              <li>{"Implementing Cisco SD-WAN for Enterprise and Cloud — LinkedIn Learning, Oct 2026"}</li>
              <li>{"Cisco CCNA v1.1 (200-301) Cert Prep — LinkedIn Learning, Oct 2026"}</li>
              <li>{"Linux Unhatched & Networking Basics — Cisco Networking Academy, Sep 2026"}</li>
            </ul>
            <p className="credential-note">{"These are course completions and training credentials. CCNA and CCNP Enterprise are currently preparation goals, not claimed certifications."}</p>
          </article>
          <article className="credential-card credential-language">
            <span className="credential-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business" aria-hidden="true">
                <path d="M12 12h.01" />
                <path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                <path d="M22 13a18.15 18.15 0 0 1-20 0" />
                <rect width="20" height="14" x="2" y="6" rx="2" />
              </svg>
            </span>
            <p className="credential-kicker">{"LANGUAGE & PRACTICE"}</p>
            <h3>{"English"}</h3>
            <p>{"Professional working proficiency."}</p>
            <div className="credential-divider" />
            <h3>{"German"}</h3>
            <p>{"A1 · Learning"}</p>
          </article>
        </div>
      </div>
    </section>
  );
}

const introductions = {
  Recruiter: 'I’m recruiting',
  'Hiring manager': 'I’m hiring for my team',
  'Project owner': 'I’m planning a project',
  'Fellow engineer': 'I’m a fellow engineer',
};

const inquiries = {
  'Network engineering': 'Could we discuss a network engineering opportunity?',
  'Systems administration': 'Could we discuss a systems administration opportunity?',
  'Network support': 'Could we talk about network support and troubleshooting?',
  'Routing & switching': 'Could we discuss a project involving VLANs, routing and switching?',
  'Windows Server & AD': 'Could we talk about Windows Server, Active Directory and DNS?',
  'Monitoring & NOC': 'Could we discuss a NOC role focused on monitoring and troubleshooting?',
  'VPNs & firewalls': 'Could we discuss a VPN or firewall project?',
  'VMware & recovery': 'Could we discuss virtualization, backups and recovery?',
  'Résumé & availability': 'Could you share your résumé and current availability?',
};

const channels = [
  ['WhatsApp', '+374 55 318247', 'https://wa.me/37455318247', 'M21 11a9 9 0 1 0-17 4L3 21l6-2a9 9 0 0 0 12-8Z'],
  ['Telegram', '+374 55 318247', 'https://t.me/+37455318247', 'M2 10 22 3l-5 18-6-6-4 3v-5l11-7-9 9'],
  ['Call', '+374 55 318247', 'tel:+37455318247', 'M4 3h5l1 5-3 2q2 5 7 7l2-3 5 1v5C11 23 1 13 4 3Z'],
  ['LinkedIn profile', 'ahmad-shirvani-it', 'https://www.linkedin.com/in/ahmad-shirvani-it/', 'M5 9v11M5 4v1M10 20V9m0 5a5 5 0 0 1 10 0v6'],
  ['GitHub projects', 'Sina-Shirvani', 'https://github.com/Sina-Shirvani', 'm7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18'],
];

export function Contact() {
  const email = 'ahmad.shirvani.1992@gmail.com';
  const [role, setRole] = useState('Recruiter');
  const [topic, setTopic] = useState('Network engineering');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [time, setTime] = useState('');
  const [edited, setEdited] = useState(null);
  const [feedback, setFeedback] = useState('');
  const draft = [
    'Hi Ahmad,',
    name.trim() && `I’m ${name.trim()}.`,
    introductions[role] + (company.trim() ? ` at ${company.trim()}` : '') + '.',
    inquiries[topic],
    time.trim() && `Would ${time.trim()} work for a call?`,
  ].filter(Boolean).join(' ');
  const message = edited ?? draft;
  const encoded = encodeURIComponent(message);

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(message);
      setFeedback('Message copied. Paste it into LinkedIn.');
    } catch {
      setFeedback('Select and copy the message manually before opening LinkedIn.');
    }
  }
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email address copied.');
    } catch {
      setCopyStatus(`Copy manually: ${email}`);
    }
  }

  return (
    <section id="contact" className="contact section-wrap section-block">
      <div className="contact-panel">
        <div className="contact-copy">
          <div className="eyebrow"><span className="status-dot" aria-hidden="true" />{"OPEN TO NETWORK & SYSTEMS ROLES"}</div>
          <h2>{"Let's build infrastructure teams can trust."}</h2>
          <p>{"Based in Yerevan, Armenia. Open to on-site, hybrid, and remote roles in network engineering, systems engineering, and network support."}</p>
          <p className="relocation-note"><strong>{"Open to relocation."}</strong>{" A visa or work permit is required."}</p>
        </div>
        <div className="message-builder" onChange={() => setFeedback('')}>
          <h3>Message me</h3>
          <p>Choose a topic and edit the draft. You send it from your own app.</p>
          {[
            ['I’m a', introductions, role, setRole],
            ['Let’s discuss', inquiries, topic, setTopic],
          ].map(([legend, options, selected, choose]) => (
            <fieldset key={legend}>
              <legend>{legend}</legend>
              <div className="message-options">
                {Object.keys(options).map(option => (
                  <label key={option}>
                    <input type="radio" name={legend} checked={option === selected} onChange={() => choose(option)} />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div className="message-fields">
            {[
              ['Your name', name, setName],
              ['Company', company, setCompany],
              ['Call time and zone', time, setTime],
            ].map(([label, value, update]) => (
              <label key={label}>{label}<input placeholder="Optional" value={value} onChange={event => update(event.target.value)} /></label>
            ))}
          </div>
          <label htmlFor="contact-message">Your message</label>
          <textarea id="contact-message" rows={5} value={message} onChange={event => setEdited(event.target.value)} />
          {edited !== null && <button type="button" className="button button-secondary" onClick={() => { setEdited(null); setFeedback(''); }}>Rebuild from selections</button>}
          <div className="message-options send-actions">
            {message.trim() && <>
              <a className="button button-primary" href={`https://wa.me/37455318247?text=${encoded}`} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="button button-secondary" href={`https://t.me/+37455318247?text=${encoded}`} target="_blank" rel="noreferrer">Telegram</a>
              <a className="button button-secondary" href={`mailto:${email}?subject=${encodeURIComponent(topic)}&body=${encoded}`}>Email</a>
              <a className="button button-secondary" href="https://www.linkedin.com/in/ahmad-shirvani-it/" target="_blank" rel="noreferrer" onClick={copyDraft}>LinkedIn</a>
            </>}
          </div>
          <small role="status">{feedback || (message.trim() ? 'LinkedIn opens my profile and copies your draft for pasting.' : 'Enter a message to choose an app.')}</small>
        </div>
        <div className="contact-actions contact-links">
          <h3>Direct contact</h3>
          {[
            ...channels.slice(0, 2),
            ['Email Ahmad', email, 'mailto:' + email, 'M2 5h20v14H2ZM2 5l10 8L22 5'],
            ...channels.slice(2),
          ].map(([label, value, href, path]) => (
            <a key={label} className="channel" href={href} target={href.startsWith('https') ? '_blank' : undefined} rel="noreferrer">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>
              <span><small>{label}</small>{value}</span>
              <span aria-hidden="true">&#8599;</span>
            </a>
          ))}
          <a className="button button-secondary resume-link" href="./Ahmad-Shirvani-Master-Resume.pdf" download>Download R&eacute;sum&eacute; (PDF) <span aria-hidden="true">&darr;</span></a>
          <button type="button" className="button button-secondary copy-email" onClick={copyEmail}>Copy email address</button>
          <p className="contact-copy-status" role="status">{copyStatus}</p>
        </div>
      </div>
    </section>
  );
}
