// Structured inventory of every zone, device, and connection visible in the Packet Tracer logical topology.

export const ZONES = [
  {
    id: "edge",
    name: "Internet / Enterprise Edge",
    shortName: "Enterprise Edge",
    platforms: "Cisco 2911, Catalyst 2960-24TT",
    uplinks: "Dual ISP crossover uplinks, PT82 transit switch, dual-homed to CORE1 & CORE2",
    bounds: { x: 24, y: 20, w: 450, h: 222 },
    labelPos: { x: 249, y: 38 },
  },
  {
    id: "satellite",
    name: "Satellite Backup Emulation",
    shortName: "Satellite Backup",
    platforms: "Cisco 2911, Cloud-PT",
    uplinks: "Serial Space Link between SAT-HQ-CLOUD & SAT-REMOTE-CLOUD, fallback to BR2-CE",
    bounds: { x: 492, y: 20, w: 770, h: 148 },
    labelPos: { x: 877, y: 38 },
  },
  {
    id: "mpls",
    name: "MPLS-Style Provider Core (PE-P-P-PE)",
    shortName: "MPLS Core",
    platforms: "Cisco 2911 (HQ-CE, PE1, P1, P2, PE2)",
    uplinks: "PE1–P1–P2–PE2 linear core serving HQ-CE, DR-CE, BR1-CE, and BR2-CE",
    bounds: { x: 492, y: 192, w: 770, h: 120 },
    labelPos: { x: 877, y: 210 },
  },
  {
    id: "hq",
    name: "HQ Redundant Campus",
    shortName: "HQ Campus",
    platforms: "3560-24PS, 2960-24TT, 5506-X ASA, WLC-2504, 7960, Servers, APs",
    uplinks: "Redundant CORE1/CORE2 L3 mesh to User, Voice, Server, Wi-Fi & DMZ switches",
    bounds: { x: 24, y: 256, w: 900, h: 600 },
    labelPos: { x: 112, y: 274 },
  },
  {
    id: "dr",
    name: "Disaster Recovery",
    shortName: "Disaster Recovery",
    platforms: "Cisco 2911, 2960-24TT, Server-PT",
    uplinks: "PE1 WAN uplink to DR-CE, DR-SW hosting DR-APP & DR-BACKUP",
    bounds: { x: 940, y: 332, w: 205, h: 360 },
    labelPos: { x: 1042, y: 350 },
  },
  {
    id: "branch",
    name: "Branch Sites",
    shortName: "Branch Sites",
    platforms: "Cisco 2911, 2960-24TT, AccessPoint-PT, 7960, PC-PT, Printer-PT",
    uplinks: "MPLS PE2 uplinks to BR1-CE & BR2-CE plus Satellite backup to BR2-CE",
    bounds: { x: 1162, y: 332, w: 485, h: 360 },
    labelPos: { x: 1404, y: 350 },
  },
  {
    id: "broadband",
    name: "Cable / Coax Broadband",
    shortName: "Cable Broadband",
    platforms: "Cloud-PT, Cable-Modem-PT, WRT300N, PC-PT",
    uplinks: "Coax broadband cloud/modem pair and remote HOME-WRT wireless router",
    bounds: { x: 940, y: 710, w: 707, h: 146 },
    labelPos: { x: 1125, y: 728 },
  },
  {
    id: "cellular",
    name: "Cellular Training",
    shortName: "Cellular Training",
    platforms: "Cell-Tower, Central Office Server, SMARTPHONE-PT",
    uplinks: "Coax link to CELL-CO and RF cellular waves to mobile endpoints",
    bounds: { x: 1280, y: 20, w: 440, h: 292 },
    labelPos: { x: 1500, y: 38 },
  },
];

export const NODES = [
  // Enterprise Edge
  { id: "ISP1", label: "ISP1", model: "2911", kind: "router", zone: "edge", x: 110, y: 78, role: "Primary ISP Edge Router" },
  { id: "ISP2", label: "ISP2", model: "2911", kind: "router", zone: "edge", x: 330, y: 78, role: "Secondary ISP Edge Router" },
  { id: "PT82-R1", label: "PT82-R1", model: "2911", kind: "router", zone: "edge", x: 220, y: 128, role: "Transit Lab Router" },
  { id: "PT82-SW1", label: "PT82-SW1", model: "2960-24TT", kind: "switch", zone: "edge", x: 420, y: 145, role: "Edge / Satellite Transit Switch" },
  { id: "EDGE1", label: "EDGE1", model: "2911", kind: "router", zone: "edge", x: 95, y: 192, role: "Primary Enterprise Edge Router" },
  { id: "EDGE2", label: "EDGE2", model: "2911", kind: "router", zone: "edge", x: 330, y: 185, role: "Secondary Enterprise Edge Router" },

  // Satellite Backup
  { id: "SAT-HQ-GW", label: "SAT-HQ-GW", model: "2911", kind: "router", zone: "satellite", x: 550, y: 108, role: "HQ Satellite Gateway Router" },
  { id: "SAT-HQ-CLOUD", label: "SAT-HQ-CLOUD", model: "Cloud-PT", kind: "cloud", zone: "satellite", x: 730, y: 86, role: "HQ Satellite Ground Station Cloud" },
  { id: "SAT-REMOTE-CLOUD", label: "SAT-REMOTE-CLOUD", model: "Cloud-PT", kind: "cloud", zone: "satellite", x: 1015, y: 86, role: "Remote Satellite Ground Station Cloud" },
  { id: "SAT-REMOTE-GW", label: "SAT-REMOTE-GW", model: "2911", kind: "router", zone: "satellite", x: 1195, y: 108, role: "Remote Satellite Gateway Router" },

  // MPLS Provider Core
  { id: "HQ-CE", label: "HQ-CE", model: "2911", kind: "router", zone: "mpls", x: 550, y: 262, role: "HQ Customer Edge Router" },
  { id: "PE1", label: "PE1", model: "2911", kind: "router", zone: "mpls", x: 730, y: 265, role: "Provider Edge Router 1" },
  { id: "P1", label: "P1", model: "2911", kind: "router", zone: "mpls", x: 885, y: 265, role: "Provider Core Router 1" },
  { id: "P2", label: "P2", model: "2911", kind: "router", zone: "mpls", x: 1040, y: 265, role: "Provider Core Router 2" },
  { id: "PE2", label: "PE2", model: "2911", kind: "router", zone: "mpls", x: 1195, y: 265, role: "Provider Edge Router 2" },

  // HQ Redundant Campus - Core & Services
  { id: "CORE1", label: "CORE1", model: "3560-24PS", kind: "l3switch", zone: "hq", x: 180, y: 332, role: "Primary Multilayer Core Switch" },
  { id: "CORE2", label: "CORE2", model: "3560-24PS", kind: "l3switch", zone: "hq", x: 380, y: 332, role: "Secondary Multilayer Core Switch" },
  { id: "WLC1", label: "WLC1", model: "WLC-2504", kind: "wlc", zone: "hq", x: 645, y: 345, role: "Wireless LAN Controller" },
  { id: "ASA-DMZ", label: "ASA-DMZ", model: "5506-X", kind: "firewall", zone: "hq", x: 830, y: 345, role: "DMZ Security Appliance" },

  // HQ Access Switches
  { id: "USER-SW", label: "USER-SW", model: "2960-24TT", kind: "switch", zone: "hq", x: 125, y: 455, role: "User Access Switch" },
  { id: "VOICE-SW", label: "VOICE-SW", model: "2960-24TT", kind: "switch", zone: "hq", x: 245, y: 455, role: "Voice Access Switch" },
  { id: "SERVER-SW", label: "SERVER-SW", model: "2960-24TT", kind: "switch", zone: "hq", x: 405, y: 455, role: "Data Center Server Switch" },
  { id: "WIFI-SW", label: "WIFI-SW", model: "2960-24TT", kind: "switch", zone: "hq", x: 645, y: 455, role: "Wireless Distribution Switch" },
  { id: "DMZ-SW", label: "DMZ-SW", model: "2960-24TT", kind: "switch", zone: "hq", x: 830, y: 455, role: "DMZ Segment Switch" },

  // HQ User & Voice Endpoints
  { id: "HQ-PC1", label: "HQ-PC1", model: "PC-PT", kind: "pc", zone: "hq", x: 64, y: 645, role: "Workstation 1" },
  { id: "HQ-PC2", label: "HQ-PC2", model: "PC-PT", kind: "pc", zone: "hq", x: 132, y: 645, role: "Workstation 2" },
  { id: "HQ-PRN1", label: "HQ-PRN1", model: "Printer-PT", kind: "printer", zone: "hq", x: 200, y: 645, role: "Network Printer" },
  { id: "PHONE1", label: "PHONE1", model: "7960", kind: "phone", zone: "hq", x: 266, y: 645, role: "Cisco IP Phone 1" },
  { id: "PHONE2", label: "PHONE2", model: "7960", kind: "phone", zone: "hq", x: 332, y: 645, role: "Cisco IP Phone 2" },
  { id: "PHONE-PC1", label: "PHONE-PC1", model: "PC-PT", kind: "pc", zone: "hq", x: 250, y: 780, role: "PC Daisy-Chained via PHONE1" },
  { id: "PHONE-PC2", label: "PHONE-PC2", model: "PC-PT", kind: "pc", zone: "hq", x: 342, y: 780, role: "PC Daisy-Chained via PHONE2" },

  // HQ Servers (positioned strictly left of Wireless APs so uplinks stay clear)
  { id: "DNS-SRV", label: "DNS-SRV", model: "Server-PT", kind: "server", zone: "hq", x: 398, y: 645, role: "Internal DNS Server" },
  { id: "WEB-SRV", label: "WEB-SRV", model: "Server-PT", kind: "server", zone: "hq", x: 462, y: 645, role: "Intranet Web Server" },
  { id: "DHCP-SRV", label: "DHCP-SRV", model: "Server-PT", kind: "server", zone: "hq", x: 526, y: 645, role: "DHCP Server" },
  { id: "NMS-SRV", label: "NMS-SRV", model: "Server-PT", kind: "server", zone: "hq", x: 590, y: 645, role: "Network Management Server" },

  // HQ Wireless & DMZ
  { id: "AP-LEGACY", label: "AP-LEGACY", model: "AccessPoint-PT", kind: "ap", zone: "hq", x: 605, y: 545, role: "Legacy 802.11g Access Point" },
  { id: "AP-N", label: "AP-N", model: "AccessPoint-PT", kind: "ap", zone: "hq", x: 680, y: 545, role: "802.11n Access Point" },
  { id: "LAP1", label: "LAP1", model: "LAP-PT", kind: "ap", zone: "hq", x: 755, y: 545, role: "Lightweight AP (CAPWAP)" },
  { id: "GUEST-WRT", label: "GUEST-WRT", model: "WRT300N", kind: "wireless_router", zone: "hq", x: 875, y: 545, role: "Guest Wi-Fi Router" },
  { id: "DMZ-WEB", label: "DMZ-WEB", model: "Server-PT", kind: "server", zone: "hq", x: 795, y: 645, role: "Public DMZ Web Server" },
  { id: "DMZ-MAIL", label: "DMZ-MAIL", model: "Server-PT", kind: "server", zone: "hq", x: 870, y: 645, role: "Public DMZ Mail Server" },
  { id: "WIFI-LAPTOP", label: "WIFI-LAPTOP", model: "Laptop-PT", kind: "laptop", zone: "hq", x: 585, y: 780, role: "Wireless Laptop Client" },
  { id: "WIFI-TABLET", label: "WIFI-TABLET", model: "TabletPC-PT", kind: "tablet", zone: "hq", x: 680, y: 780, role: "Wireless Tablet Client" },
  { id: "WIFI-PHONE", label: "WIFI-PHONE", model: "SMARTPHONE-PT", kind: "smartphone", zone: "hq", x: 775, y: 780, role: "Wireless Smartphone Client" },

  // Disaster Recovery
  { id: "DR-CE", label: "DR-CE", model: "2911", kind: "router", zone: "dr", x: 1042, y: 405, role: "Disaster Recovery Edge Router" },
  { id: "DR-SW", label: "DR-SW", model: "2960-24TT", kind: "switch", zone: "dr", x: 1042, y: 528, role: "DR Access Switch" },
  { id: "DR-APP", label: "DR-APP", model: "Server-PT", kind: "server", zone: "dr", x: 996, y: 645, role: "DR Application Replica Server" },
  { id: "DR-BACKUP", label: "DR-BACKUP", model: "Server-PT", kind: "server", zone: "dr", x: 1088, y: 645, role: "DR Backup Vault Server" },

  // Branch Sites
  { id: "BR1-CE", label: "BR1-CE", model: "2911", kind: "router", zone: "branch", x: 1270, y: 405, role: "Branch 1 Edge Router" },
  { id: "BR1-SW", label: "BR1-SW", model: "2960-24TT", kind: "switch", zone: "branch", x: 1270, y: 515, role: "Branch 1 LAN Switch" },
  { id: "BR1-PC1", label: "BR1-PC1", model: "PC-PT", kind: "pc", zone: "branch", x: 1205, y: 645, role: "Branch 1 Workstation 1" },
  { id: "BR1-PC2", label: "BR1-PC2", model: "PC-PT", kind: "pc", zone: "branch", x: 1275, y: 645, role: "Branch 1 Workstation 2" },
  { id: "BR1-PRN", label: "BR1-PRN", model: "Printer-PT", kind: "printer", zone: "branch", x: 1345, y: 645, role: "Branch 1 Printer" },
  { id: "BR1-AP", label: "BR1-AP", model: "AccessPoint-PT", kind: "ap", zone: "branch", x: 1390, y: 545, role: "Branch 1 Access Point" },

  { id: "BR2-CE", label: "BR2-CE", model: "2911", kind: "router", zone: "branch", x: 1510, y: 405, role: "Branch 2 Edge Router" },
  { id: "BR2-SW", label: "BR2-SW", model: "2960-24TT", kind: "switch", zone: "branch", x: 1510, y: 515, role: "Branch 2 LAN Switch" },
  { id: "BR2-PC1", label: "BR2-PC1", model: "PC-PT", kind: "pc", zone: "branch", x: 1445, y: 645, role: "Branch 2 Workstation" },
  { id: "BR2-PHONE", label: "BR2-PHONE", model: "7960", kind: "phone", zone: "branch", x: 1518, y: 645, role: "Branch 2 IP Phone" },
  { id: "BR2-PHONE-PC", label: "BR2-PHONE-PC", model: "PC-PT", kind: "pc", zone: "branch", x: 1592, y: 645, role: "Branch 2 Phone Workstation" },

  // Cable / Coax Broadband
  { id: "CABLE-CLOUD", label: "CABLE-CLOUD", model: "Cloud-PT", kind: "cloud", zone: "broadband", x: 1035, y: 792, role: "DOCSIS Cable Provider Cloud" },
  { id: "CABLE-MODEM", label: "CABLE-MODEM", model: "Cable-Modem-PT", kind: "modem", zone: "broadband", x: 1175, y: 792, role: "Broadband Cable Modem" },
  { id: "HOME-WRT", label: "HOME-WRT", model: "WRT300N", kind: "wireless_router", zone: "broadband", x: 1575, y: 775, role: "Remote Home Wireless Router" },
  { id: "HOME-PC", label: "HOME-PC", model: "PC-PT", kind: "pc", zone: "broadband", x: 1445, y: 802, role: "Remote Teleworker PC" },

  // Cellular Training
  { id: "CELL-TOWER", label: "CELL-TOWER", model: "Cell-Tower", kind: "tower", zone: "cellular", x: 1425, y: 92, role: "Cellular Base Station Tower" },
  { id: "CELL-CO", label: "CELL-CO", model: "Central Office Server", kind: "co_server", zone: "cellular", x: 1590, y: 165, role: "Cellular Central Office Server" },
  { id: "CELL-PHONE", label: "CELL-PHONE", model: "SMARTPHONE-PT", kind: "smartphone", zone: "cellular", x: 1425, y: 256, role: "Mobile Cellular Handset" },
];

export const LINKS = [
  // Edge & WAN
  { from: "ISP1", to: "EDGE1", type: "cross", status: "up" },
  { from: "ISP2", to: "EDGE2", type: "cross", status: "up" },
  { from: "EDGE1", to: "EDGE2", type: "cross", status: "up" },
  { from: "PT82-R1", to: "PT82-SW1", type: "straight", status: "up" },
  { from: "EDGE1", to: "CORE1", type: "cross", status: "up" },
  { from: "EDGE2", to: "CORE2", type: "cross", status: "up" },
  { from: "SAT-HQ-GW", to: "PT82-SW1", type: "straight", status: "up" },
  { from: "PT82-SW1", to: "CORE2", type: "straight", status: "up" },

  // Satellite Emulation
  { from: "SAT-HQ-GW", to: "SAT-HQ-CLOUD", type: "straight", status: "up" },
  { from: "SAT-HQ-CLOUD", to: "SAT-REMOTE-CLOUD", type: "serial", status: "up" },
  { from: "SAT-REMOTE-CLOUD", to: "SAT-REMOTE-GW", type: "straight", status: "up" },
  { from: "SAT-REMOTE-GW", to: "BR2-CE", type: "cross", status: "up" },

  // MPLS Provider Core
  { from: "CORE1", to: "HQ-CE", type: "straight", status: "up" },
  { from: "CORE2", to: "HQ-CE", type: "straight", status: "up" },
  { from: "HQ-CE", to: "PE1", type: "cross", status: "up" },
  { from: "PE1", to: "P1", type: "cross", status: "up" },
  { from: "P1", to: "P2", type: "cross", status: "up" },
  { from: "P2", to: "PE2", type: "cross", status: "up" },
  { from: "PE1", to: "DR-CE", type: "cross", status: "up" },
  { from: "PE2", to: "BR1-CE", type: "cross", status: "up" },
  { from: "PE2", to: "BR2-CE", type: "cross", status: "up" },

  // HQ Core Mesh
  { from: "CORE1", to: "CORE2", type: "cross", status: "up" },
  { from: "CORE1", to: "USER-SW", type: "cross", status: "up" },
  { from: "CORE2", to: "USER-SW", type: "cross", status: "stp" },
  { from: "CORE1", to: "VOICE-SW", type: "cross", status: "up" },
  { from: "CORE2", to: "VOICE-SW", type: "cross", status: "stp" },
  { from: "CORE1", to: "SERVER-SW", type: "cross", status: "up" },
  { from: "CORE2", to: "SERVER-SW", type: "cross", status: "up" },
  { from: "CORE1", to: "WIFI-SW", type: "cross", status: "up" },
  { from: "CORE2", to: "WIFI-SW", type: "cross", status: "stp" },

  // HQ Services & DMZ
  { from: "WIFI-SW", to: "WLC1", type: "straight", status: "up" },
  { from: "WIFI-SW", to: "GUEST-WRT", type: "straight", status: "up" },
  { from: "ASA-DMZ", to: "DMZ-SW", type: "straight", status: "up" },
  { from: "DMZ-SW", to: "DMZ-WEB", type: "straight", status: "up" },
  { from: "DMZ-SW", to: "DMZ-MAIL", type: "straight", status: "up" },

  // User & Voice
  { from: "USER-SW", to: "HQ-PC1", type: "straight", status: "up" },
  { from: "USER-SW", to: "HQ-PC2", type: "straight", status: "up" },
  { from: "USER-SW", to: "HQ-PRN1", type: "straight", status: "up" },
  { from: "USER-SW", to: "PHONE1", type: "cross", status: "up" },
  { from: "USER-SW", to: "PHONE2", type: "cross", status: "up" },
  { from: "PHONE1", to: "PHONE-PC1", type: "straight", status: "up" },
  { from: "PHONE2", to: "PHONE-PC2", type: "straight", status: "up" },

  // HQ Servers
  { from: "SERVER-SW", to: "DNS-SRV", type: "straight", status: "up" },
  { from: "SERVER-SW", to: "WEB-SRV", type: "straight", status: "up" },
  { from: "SERVER-SW", to: "DHCP-SRV", type: "straight", status: "up" },
  { from: "SERVER-SW", to: "NMS-SRV", type: "straight", status: "up" },

  // HQ Wi-Fi APs
  { from: "WIFI-SW", to: "AP-LEGACY", type: "straight", status: "up" },
  { from: "WIFI-SW", to: "AP-N", type: "straight", status: "up" },
  { from: "WIFI-SW", to: "LAP1", type: "straight", status: "capwap" },

  // Disaster Recovery
  { from: "DR-CE", to: "DR-SW", type: "straight", status: "up" },
  { from: "DR-SW", to: "DR-APP", type: "straight", status: "up" },
  { from: "DR-SW", to: "DR-BACKUP", type: "straight", status: "up" },

  // Branch 1 & 2
  { from: "BR1-CE", to: "BR1-SW", type: "straight", status: "up" },
  { from: "BR1-SW", to: "BR1-PC1", type: "straight", status: "up" },
  { from: "BR1-SW", to: "BR1-PC2", type: "straight", status: "up" },
  { from: "BR1-SW", to: "BR1-PRN", type: "straight", status: "up" },
  { from: "BR1-SW", to: "BR1-AP", type: "straight", status: "up" },

  { from: "BR2-CE", to: "BR2-SW", type: "straight", status: "up" },
  { from: "BR2-SW", to: "BR2-PC1", type: "straight", status: "up" },
  { from: "BR2-SW", to: "BR2-PHONE-PC", type: "straight", status: "up" },

  // Broadband & Cellular RF
  { from: "HOME-WRT", to: "HOME-PC", type: "straight", status: "up" },
  { from: "HOME-WRT", to: "CELL-PHONE", type: "wireless", status: "rf" },
  { from: "CELL-TOWER", to: "CELL-CO", type: "coax", status: "up" },
  { from: "CELL-TOWER", to: "CELL-PHONE", type: "wireless", status: "rf" },
  { from: "CELL-TOWER", to: "WIFI-TABLET", type: "wireless", status: "rf" },
  { from: "CELL-TOWER", to: "WIFI-PHONE", type: "wireless", status: "rf" },
  { from: "GUEST-WRT", to: "WIFI-PHONE", type: "wireless", status: "rf" },
];
