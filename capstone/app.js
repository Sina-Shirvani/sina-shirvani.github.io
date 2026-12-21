import { ZONES, NODES, LINKS } from "./data/topology.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const state = {
  zone: "all",
  query: "",
  selectedId: null,
  zoom: 1,
};

const els = {
  metaScheme: document.querySelector('meta[name="color-scheme"]'),
  themeToggle: document.getElementById("theme-toggle"),
  searchInput: document.getElementById("device-search"),
  clearFilters: document.getElementById("clear-filters"),
  filterForm: document.getElementById("filter-form"),
  filterPills: [...document.querySelectorAll(".filter-pill")],
  liveStatus: document.getElementById("live-status"),
  layerZones: document.getElementById("layer-zones"),
  layerLinks: document.getElementById("layer-links"),
  layerNodes: document.getElementById("layer-nodes"),
  topologyViewport: document.getElementById("topology-viewport"),
  topologyStage: document.getElementById("topology-stage"),
  zoomIn: document.getElementById("zoom-in"),
  zoomOut: document.getElementById("zoom-out"),
  zoomReset: document.getElementById("zoom-reset"),
  zoomReadout: document.getElementById("zoom-readout"),
  zoneCardsGrid: document.getElementById("zone-cards-grid"),
  zoneTableBody: document.getElementById("zone-table-body"),
  statZones: document.getElementById("stat-zones"),
  statDevices: document.getElementById("stat-devices"),
  statLinks: document.getElementById("stat-links"),
  dialog: document.getElementById("device-dialog"),
  dialogZone: document.getElementById("dialog-zone"),
  dialogTitle: document.getElementById("dialog-title"),
  dialogBody: document.getElementById("dialog-body"),
};

const nodeById = new Map(NODES.map((n) => [n.id, n]));
const zoneById = new Map(ZONES.map((z) => [z.id, z]));

function createSvgElement(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function getDeviceGlyphPaths(kind) {
  switch (kind) {
    case "router":
      return `
        <circle cx="0" cy="0" r="14" fill="#1d6fa5" stroke="#0f3d5e" stroke-width="1.5"/>
        <path d="M-7 -4 L7 4 M7 -4 L-7 4 M0 -9 L0 9" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
      `;
    case "l3switch":
      return `
        <rect x="-15" y="-12" width="30" height="24" rx="3" fill="#155e75" stroke="#083344" stroke-width="1.5"/>
        <path d="M-9 0 L9 0 M0 -7 L0 7 M-6 -5 L6 5 M6 -5 L-6 5" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
      `;
    case "switch":
      return `
        <rect x="-16" y="-8" width="32" height="16" rx="2" fill="#2563eb" stroke="#1e3a8a" stroke-width="1.4"/>
        <path d="M-10 -3 L10 -3 M-10 3 L10 3" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
      `;
    case "firewall":
      return `
        <rect x="-12" y="-14" width="24" height="28" rx="3" fill="#b91c1c" stroke="#7f1d1d" stroke-width="1.4"/>
        <path d="M-12 -4 L12 -4 M-12 5 L12 5 M0 -14 L0 -4 M-6 -4 L-6 5 M6 5 L6 14" stroke="#fecaca" stroke-width="1.2"/>
      `;
    case "wlc":
      return `
        <rect x="-16" y="-8" width="32" height="16" rx="2" fill="#0d9488" stroke="#115e59" stroke-width="1.4"/>
        <circle cx="-8" cy="0" r="2" fill="#ccfbf1"/>
        <circle cx="0" cy="0" r="2" fill="#ccfbf1"/>
        <circle cx="8" cy="0" r="2" fill="#ccfbf1"/>
      `;
    case "cloud":
      return `
        <path d="M-16 6 C-21 6 -22 -2 -16 -4 C-15 -11 -6 -13 -1 -9 C4 -14 14 -11 15 -4 C21 -3 21 6 15 6 Z" fill="#64748b" stroke="#334155" stroke-width="1.4"/>
      `;
    case "server":
    case "co_server":
      return `
        <rect x="-10" y="-15" width="20" height="30" rx="2" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
        <line x1="-6" y1="-8" x2="6" y2="-8" stroke="#38bdf8" stroke-width="1.6"/>
        <line x1="-6" y1="-2" x2="6" y2="-2" stroke="#94a3b8" stroke-width="1.4"/>
        <circle cx="0" cy="7" r="2" fill="#22c55e"/>
      `;
    case "ap":
    case "wireless_router":
      return `
        <rect x="-14" y="-6" width="28" height="13" rx="2" fill="#0284c7" stroke="#0c4a6e" stroke-width="1.4"/>
        <path d="M-8 -6 L-10 -15 M8 -6 L10 -15" stroke="#0284c7" stroke-width="1.8" stroke-linecap="round"/>
      `;
    case "phone":
      return `
        <rect x="-12" y="-9" width="24" height="18" rx="3" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="-4" y="-6" width="12" height="8" rx="1" fill="#bae6fd"/>
      `;
    case "smartphone":
      return `
        <rect x="-8" y="-13" width="16" height="26" rx="3" fill="#334155" stroke="#0f172a" stroke-width="1.4"/>
        <rect x="-5" y="-9" width="10" height="17" rx="1" fill="#7dd3fc"/>
      `;
    case "tablet":
    case "laptop":
      return `
        <rect x="-13" y="-10" width="26" height="17" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="-10" y="-7" width="20" height="11" fill="#bae6fd"/>
        <line x1="-16" y1="10" x2="16" y2="10" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
      `;
    case "printer":
      return `
        <rect x="-13" y="-6" width="26" height="14" rx="2" fill="#64748b" stroke="#334155" stroke-width="1.4"/>
        <rect x="-8" y="-12" width="16" height="7" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>
      `;
    case "modem":
      return `
        <rect x="-15" y="-7" width="30" height="14" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
        <circle cx="-7" cy="0" r="1.8" fill="#4ade80"/>
        <circle cx="0" cy="0" r="1.8" fill="#4ade80"/>
        <circle cx="7" cy="0" r="1.8" fill="#38bdf8"/>
      `;
    case "tower":
      return `
        <path d="M0 -18 L-10 15 M0 -18 L10 15 M-6 3 L6 3 M-8 10 L8 10" stroke="#1d4ed8" stroke-width="2" fill="none" stroke-linecap="round"/>
        <circle cx="0" cy="-18" r="3" fill="#ef4444"/>
      `;
    default: // pc
      return `
        <rect x="-12" y="-11" width="24" height="17" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="-9" y="-8" width="18" height="11" fill="#bae6fd"/>
        <path d="M-5 9 L5 9 M0 6 L0 9" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
      `;
  }
}

function buildLinkPath(a, b, type) {
  if (type === "serial") {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    return `M ${a.x} ${a.y} L ${mx - 12} ${my - 8} L ${mx + 12} ${my + 8} L ${b.x} ${b.y}`;
  }
  return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
}

function renderTopologySvg() {
  els.layerZones.replaceChildren();
  els.layerLinks.replaceChildren();
  els.layerNodes.replaceChildren();

  for (const z of ZONES) {
    const g = createSvgElement("g", { "data-zone-id": z.id });
    const rect = createSvgElement("rect", {
      class: "zone-box",
      x: z.bounds.x,
      y: z.bounds.y,
      width: z.bounds.w,
      height: z.bounds.h,
    });
    const text = createSvgElement("text", {
      class: "zone-title",
      x: z.labelPos.x,
      y: z.labelPos.y,
      "text-anchor": "middle",
    });
    text.textContent = z.name;
    g.append(rect, text);
    els.layerZones.append(g);
  }

  for (const link of LINKS) {
    const a = nodeById.get(link.from);
    const b = nodeById.get(link.to);
    if (!a || !b) continue;

    const g = createSvgElement("g", {
      "data-from": link.from,
      "data-to": link.to,
    });

    const path = createSvgElement("path", {
      class: `topo-link topo-link--${link.type}`,
      d: buildLinkPath(a, b, link.type),
    });
    g.append(path);

    if (link.type !== "wireless") {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const offset = Math.min(26, len * 0.28);
      const ux = dx / len;
      const uy = dy / len;

      const dot1 = createSvgElement("circle", {
        class: `link-dot link-dot--${link.status === "stp" ? "stp" : "up"}`,
        cx: (a.x + ux * offset).toFixed(1),
        cy: (a.y + uy * offset).toFixed(1),
        r: 3.3,
      });
      const dot2 = createSvgElement("circle", {
        class: `link-dot link-dot--${link.status === "capwap" ? "capwap" : "up"}`,
        cx: (b.x - ux * offset).toFixed(1),
        cy: (b.y - uy * offset).toFixed(1),
        r: 3.3,
      });
      g.append(dot1, dot2);
    }

    els.layerLinks.append(g);
  }

  for (const node of NODES) {
    const g = createSvgElement("g", {
      class: "topo-node",
      transform: `translate(${node.x}, ${node.y})`,
      tabindex: "0",
      role: "button",
      "aria-label": `${node.model} ${node.label}, ${zoneById.get(node.zone)?.shortName ?? node.zone}`,
      "data-node-id": node.id,
      "data-zone-id": node.zone,
    });

    const hitbox = createSvgElement("rect", {
      class: "node-hitbox",
      x: -36,
      y: -24,
      width: 72,
      height: 68,
    });

    const iconGroup = createSvgElement("g", { "aria-hidden": "true" });
    iconGroup.innerHTML = getDeviceGlyphPaths(node.kind);

    const modelText = createSvgElement("text", {
      class: "node-model",
      x: 0,
      y: 27,
    });
    modelText.textContent = node.model;

    const labelText = createSvgElement("text", {
      class: "node-label",
      x: 0,
      y: 39,
    });
    labelText.textContent = node.label;

    // Separate the two SVG lines in the text alternative as well.
    g.append(hitbox, iconGroup, modelText, document.createTextNode(" "), labelText);

    g.addEventListener("click", () => selectAndInspect(node.id));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        selectAndInspect(node.id);
      } else if (e.key === " ") {
        e.preventDefault();
      }
    });
    g.addEventListener("keyup", (e) => {
      if (e.key === " ") {
        e.preventDefault();
        selectAndInspect(node.id);
      }
    });

    els.layerNodes.append(g);
  }
}

function getFilteredNodes() {
  const q = state.query.trim().toLowerCase();
  return NODES.filter((node) => {
    const zoneMatch = state.zone === "all" || node.zone === state.zone;
    const queryMatch =
      !q ||
      node.label.toLowerCase().includes(q) ||
      node.model.toLowerCase().includes(q) ||
      node.role.toLowerCase().includes(q);
    return zoneMatch && queryMatch;
  });
}

function applyVisualFilters() {
  const visibleNodes = new Set(getFilteredNodes().map((n) => n.id));
  const neighbors = new Set();

  if (state.selectedId) {
    neighbors.add(state.selectedId);
    for (const link of LINKS) {
      if (link.from === state.selectedId) neighbors.add(link.to);
      if (link.to === state.selectedId) neighbors.add(link.from);
    }
  }

  for (const nodeEl of els.layerNodes.children) {
    const id = nodeEl.dataset.nodeId;
    const inFilter = visibleNodes.has(id);
    const inFocus = !state.selectedId || neighbors.has(id);
    nodeEl.classList.toggle("is-dimmed", !(inFilter && inFocus));
    nodeEl.classList.toggle("is-selected", id === state.selectedId);
  }

  for (const linkEl of els.layerLinks.children) {
    const { from, to } = linkEl.dataset;
    const inFilter = visibleNodes.has(from) && visibleNodes.has(to);
    const connected = state.selectedId && (from === state.selectedId || to === state.selectedId);
    linkEl.classList.toggle("is-highlighted", Boolean(connected));
    linkEl.classList.toggle("is-dimmed", !(inFilter && (!state.selectedId || connected)));
  }

  renderDirectoryCards(visibleNodes);
  announceStatus(`${visibleNodes.size} of ${NODES.length} devices matching current filter.`);
}

function renderDirectoryCards(visibleIds) {
  els.zoneCardsGrid.replaceChildren();

  const activeZones = ZONES.filter((z) => state.zone === "all" || z.id === state.zone);

  for (const z of activeZones) {
    const zoneNodes = NODES.filter((n) => n.zone === z.id && visibleIds.has(n.id));
    if (zoneNodes.length === 0) continue;

    const card = document.createElement("article");
    card.className = "zone-card";

    const head = document.createElement("div");
    head.className = "zone-card-head";
    const h3 = document.createElement("h3");
    h3.textContent = z.name;
    const badge = document.createElement("span");
    badge.className = "zone-count";
    badge.textContent = `${zoneNodes.length} devices`;
    head.append(h3, badge);

    const summary = document.createElement("p");
    summary.className = "zone-summary";
    summary.textContent = z.uplinks;

    const list = document.createElement("ul");
    list.className = "device-chip-list";
    for (const node of zoneNodes) {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "device-chip";
      const strong = document.createElement("strong");
      strong.textContent = node.label;
      const modelSpan = document.createElement("span");
      modelSpan.className = "chip-model";
      modelSpan.textContent = node.model;
      btn.append(strong, " ", modelSpan);
      btn.addEventListener("click", () => selectAndInspect(node.id));
      li.append(btn);
      list.append(li);
    }

    card.append(head, summary, list);
    els.zoneCardsGrid.append(card);
  }
}

function renderSummaryTable() {
  els.zoneTableBody.replaceChildren();
  for (const z of ZONES) {
    const count = NODES.filter((n) => n.zone === z.id).length;
    const tr = document.createElement("tr");
    const th = document.createElement("th");
    th.scope = "row";
    th.textContent = z.name;

    const tdCount = document.createElement("td");
    tdCount.textContent = String(count);

    const tdPlatforms = document.createElement("td");
    tdPlatforms.textContent = z.platforms;

    const tdUplinks = document.createElement("td");
    tdUplinks.textContent = z.uplinks;

    tr.append(th, tdCount, tdPlatforms, tdUplinks);
    els.zoneTableBody.append(tr);
  }
}

function selectAndInspect(nodeId) {
  state.selectedId = nodeId;
  applyVisualFilters();

  const node = nodeById.get(nodeId);
  if (!node) return;
  const zone = zoneById.get(node.zone);
  const connectedLinks = LINKS.filter((l) => l.from === nodeId || l.to === nodeId);

  els.dialogZone.textContent = zone ? zone.name : node.zone;
  els.dialogTitle.textContent = node.label;

  els.dialogBody.replaceChildren();

  const spec = document.createElement("dl");
  spec.className = "spec-list";
  const entries = [
    ["Model / Platform", node.model],
    ["Device Role", node.role],
    ["Connected Links", String(connectedLinks.length)],
  ];
  for (const [label, val] of entries) {
    const wrap = document.createElement("div");
    const dt = document.createElement("dt");
    dt.textContent = label;
    const dd = document.createElement("dd");
    dd.textContent = val;
    wrap.append(dt, dd);
    spec.append(wrap);
  }

  const heading = document.createElement("h2");
  heading.textContent = "Connected Neighbors";

  const list = document.createElement("ul");
  list.className = "neighbor-list";

  if (connectedLinks.length === 0) {
    const li = document.createElement("li");
    li.className = "neighbor-item";
    li.textContent = "No direct cable or RF links shown in logical view (standalone/wireless coverage).";
    list.append(li);
  } else {
    for (const link of connectedLinks) {
      const peerId = link.from === nodeId ? link.to : link.from;
      const peer = nodeById.get(peerId);
      const li = document.createElement("li");
      li.className = "neighbor-item";

      const info = document.createElement("span");
      const peerStrong = document.createElement("strong");
      peerStrong.textContent = peerId;
      info.append(
        peerStrong,
        ` (${peer?.model ?? ""}) — ${link.type.toUpperCase()} (${link.status.toUpperCase()})`
      );

      const jumpBtn = document.createElement("button");
      jumpBtn.type = "button";
      jumpBtn.className = "btn btn-secondary";
      jumpBtn.textContent = `Inspect ${peerId}`;
      jumpBtn.addEventListener("click", () => {
        els.dialog.close();
        selectAndInspect(peerId);
      });

      li.append(info, jumpBtn);
      list.append(li);
    }
  }

  els.dialogBody.append(spec, heading, list);
  if (!els.dialog.open) {
    els.dialog.showModal();
  }
}

function setZoom(nextZoom) {
  delete els.topologyStage.dataset.fit;
  state.zoom = Math.min(2.2, Math.max(0.65, Number(nextZoom.toFixed(2))));
  els.topologyStage.style.setProperty("--zoom", String(state.zoom));
  els.zoomReadout.textContent = `${Math.round(state.zoom * 100)}%`;
}

function fitToViewport() {
  els.topologyStage.dataset.fit = "true";
  const vw = els.topologyViewport.clientWidth || 1060;
  const pct = Math.min(100, Math.max(25, Math.round((vw / 1060) * 100)));
  state.zoom = pct / 100;
  els.zoomReadout.textContent = vw < 1060 ? `Fit (${pct}%)` : "100%";
  els.topologyViewport.scrollTo({ left: 0, top: 0, behavior: "smooth" });
}

let liveTimer = null;
function announceStatus(message) {
  clearTimeout(liveTimer);
  liveTimer = setTimeout(() => {
    els.liveStatus.textContent = message;
  }, 180);
}

/* Two-state color-scheme toggle synchronized with <meta name="color-scheme"> */
function getSystemScheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getRenderedScheme() {
  const current = els.metaScheme.content;
  if (current === "light" || current === "dark") return current;
  return getSystemScheme();
}

function toggleColorScheme() {
  const target = getRenderedScheme() === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  try {
    if (target === system) {
      localStorage.removeItem("color-scheme");
      els.metaScheme.content = "light dark";
    } else {
      localStorage.setItem("color-scheme", target);
      els.metaScheme.content = target;
    }
  } catch {
    els.metaScheme.content = target === system ? "light dark" : target;
  }
}

function setupDialogLightDismissFallback() {
  if ("closedBy" in HTMLDialogElement.prototype) return;
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  els.dialog.addEventListener("pointerdown", (e) => {
    pressedOutside = outside(e, els.dialog);
  });
  els.dialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e, els.dialog)) {
      els.dialog.close();
    }
  });
}

function init() {
  els.statZones.textContent = String(ZONES.length);
  els.statDevices.textContent = String(NODES.length);
  els.statLinks.textContent = String(LINKS.length);

  renderTopologySvg();
  renderSummaryTable();
  applyVisualFilters();
  setupDialogLightDismissFallback();

  els.themeToggle.addEventListener("click", toggleColorScheme);
  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme") {
      els.metaScheme.content = e.newValue === "light" || e.newValue === "dark" ? e.newValue : "light dark";
    }
  });

  els.filterForm.addEventListener("submit", (e) => e.preventDefault());
  els.searchInput.addEventListener("input", () => {
    state.query = els.searchInput.value;
    applyVisualFilters();
  });

  els.clearFilters.addEventListener("click", () => {
    state.zone = "all";
    state.query = "";
    state.selectedId = null;
    els.searchInput.value = "";
    for (const pill of els.filterPills) {
      const isAll = pill.dataset.zone === "all";
      pill.classList.toggle("is-active", isAll);
      pill.setAttribute("aria-pressed", String(isAll));
    }
    applyVisualFilters();
  });

  for (const pill of els.filterPills) {
    pill.addEventListener("click", () => {
      state.zone = pill.dataset.zone;
      state.selectedId = null;
      for (const p of els.filterPills) {
        const active = p === pill;
        p.classList.toggle("is-active", active);
        p.setAttribute("aria-pressed", String(active));
      }
      applyVisualFilters();
    });
  }

  els.zoomIn.addEventListener("click", () => {
    const base = els.topologyStage.dataset.fit === "true" ? Math.max(0.65, state.zoom) : state.zoom;
    setZoom(base + 0.2);
  });
  els.zoomOut.addEventListener("click", () => {
    const base = els.topologyStage.dataset.fit === "true" ? Math.max(0.85, state.zoom) : state.zoom;
    setZoom(base - 0.2);
  });
  els.zoomReset.addEventListener("click", fitToViewport);

  els.dialog.addEventListener("close", () => {
    els.dialog.returnValue = "";
  });
}

init();
