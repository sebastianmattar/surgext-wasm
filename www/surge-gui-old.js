import { CONNECTORS, IMAGE_MAP, SLIDER_DIMS, WINDOW } from "./surge-layout.js";

const SVG_BASE = "svg/";

/** Resolve absolute (x,y) for a connector, accounting for parent groups */
function resolvePosition(c, connectorMap) {
  let ax = c.x, ay = c.y;
  if (c.parent) {
    const p = connectorMap.get(c.parent);
    if (p) {
      const pp = resolvePosition(p, connectorMap);
      ax += pp.x;
      ay += pp.y;
    }
  }
  return { x: ax, y: ay };
}

/** Resolve control width/height. For sliders, use known dimensions. */
function resolveSize(c) {
  if (c.w != null && c.h != null) return { w: c.w, h: c.h };
  if (c.type === "Slider") {
    const dim = c.orientation === "v" ? SLIDER_DIMS.vertical : SLIDER_DIMS.horizontal;
    return { w: dim.controlW, h: dim.controlH };
  }
  if (c.type === "Group") return { w: 0, h: 0 };
  return { w: 30, h: 15 }; // fallback
}

/** Get SVG path for an image ID */
function svgPath(bgId) {
  const name = IMAGE_MAP[bgId];
  return name ? `${SVG_BASE}${name}.svg` : null;
}

/**
 * For a multi-frame SVG, compute the frame dimensions.
 * Convention: frames stacked vertically when rows > 1, horizontally when cols > 1.
 */
function getFrameClip(c, svgW, svgH) {
  if (!c.frames || c.frames <= 1) return null;
  const rows = c.rows || c.frames;
  const cols = c.cols || 1;
  // First frame is at top-left
  return {
    frameW: svgW / cols,
    frameH: svgH / rows,
  };
}

/** Build a lookup map from connector id → connector */
function buildConnectorMap() {
  const m = new Map();
  for (const c of CONNECTORS) m.set(c.id, c);
  return m;
}

/** Preload an SVG and return its natural dimensions */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ src, w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

// Type → color mapping for debug outlines
const TYPE_COLORS = {
  Slider: "#4488ff",
  MultiSwitch: "#ff8844",
  Switch: "#44cc44",
  FilterSelector: "#cc44cc",
  OscMenu: "#cccc44",
  FxMenu: "#cccc44",
  NumberField: "#44cccc",
  LFODisplay: "#8844cc",
  VuMeter: "#cc4444",
  Custom: "#888888",
  WaveShaperSelector: "#ff44ff",
};

export async function renderLayout(container) {
  const connectorMap = buildConnectorMap();

  // Create the main container
  container.style.position = "relative";
  container.style.width = `${WINDOW.w}px`;
  container.style.height = `${WINDOW.h}px`;
  container.style.overflow = "hidden";
  container.style.backgroundColor = "#1a1a2e";

  // 1. Load and render main background
  const bgPath = svgPath(102);
  if (bgPath) {
    const bgImg = document.createElement("img");
    bgImg.src = bgPath;
    bgImg.style.cssText = `position:absolute;top:0;left:0;width:${WINDOW.w}px;height:${WINDOW.h}px;pointer-events:none;`;
    container.appendChild(bgImg);
  }

  // 2. Preload all referenced SVGs
  const usedBgIds = new Set();
  for (const c of CONNECTORS) {
    if (c.bgId) usedBgIds.add(c.bgId);
  }
  // Always include slider tray/handle
  usedBgIds.add(154); // SLIDER_HORIZ_BG
  usedBgIds.add(105); // SLIDER_VERT_BG
  usedBgIds.add(153); // SLIDER_HORIZ_HANDLE
  usedBgIds.add(157); // SLIDER_VERT_HANDLE

  const svgCache = {};
  const loadPromises = [];
  for (const bgId of usedBgIds) {
    const path = svgPath(bgId);
    if (path) {
      loadPromises.push(
        loadImage(path)
          .then((data) => { svgCache[bgId] = data; })
          .catch(() => {}) // silently skip missing SVGs
      );
    }
  }
  await Promise.all(loadPromises);

  // 3. Render each connector
  for (const c of CONNECTORS) {
    if (c.type === "Group") continue; // groups are just coordinate anchors

    const pos = resolvePosition(c, connectorMap);
    const size = resolveSize(c);

    if (c.type === "Slider") {
      renderSlider(container, c, pos, svgCache);
    } else if (c.bgId && svgCache[c.bgId]) {
      renderSvgControl(container, c, pos, size, svgCache);
    } else {
      renderPlaceholder(container, c, pos, size);
    }
  }

  // 4. Add legend
  addLegend(container);
}

function renderSlider(container, c, pos, svgCache) {
  const isVert = c.orientation === "v";
  const dims = isVert ? SLIDER_DIMS.vertical : SLIDER_DIMS.horizontal;
  const trayBgId = isVert ? 105 : 154;
  const trayInfo = svgCache[trayBgId];

  if (!trayInfo) {
    renderPlaceholder(container, c, pos, { w: dims.controlW, h: dims.controlH });
    return;
  }

  // The slider tray SVG contains a grid of tray variants.
  // Horizontal: 399×84 → 3 columns × 6 rows. Each tray = 133×14.
  // Vertical:   48×281 → 3 columns × ~4 rows. Each tray = 16×75ish.
  // Show just the first variant (top-left cell) via inline SVG clipping.

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", dims.w);
  svg.setAttribute("height", dims.h);
  svg.setAttribute("viewBox", `0 0 ${dims.w} ${dims.h}`);
  svg.style.cssText = `position:absolute; left:${pos.x + 2}px; top:${pos.y + (isVert ? 2 : 5)}px;`;
  svg.classList.add("surge-control", "surge-slider");
  svg.dataset.type = c.type;
  svg.dataset.id = c.id;

  const image = document.createElementNS(svgNS, "image");
  image.setAttribute("href", trayInfo.src);
  image.setAttribute("x", 0);
  image.setAttribute("y", 0);
  image.setAttribute("width", trayInfo.w);
  image.setAttribute("height", trayInfo.h);
  svg.appendChild(image);

  const title = document.createElementNS(svgNS, "title");
  title.textContent = c.id;
  svg.appendChild(title);

  container.appendChild(svg);
}

function renderSvgControl(container, c, pos, size, svgCache) {
  const info = svgCache[c.bgId];
  if (!info) return;

  // Use the connector's w/h as the frame dimensions — this is authoritative.
  // Computing from SVG dimensions / frame count fails when the SVG contains
  // more visual rows than the control's logical frame count (e.g. bmp00145).
  const frameW = size.w;
  const frameH = size.h;

  // Pick which frame to display (frame 0 = default state)
  const showFrame = 0;
  const cols = c.cols || 1;
  const frameCol = showFrame % cols;
  const frameRow = Math.floor(showFrame / cols);

  // Use inline SVG with <image> for reliable viewport clipping.
  // CSS background-image doesn't properly clip SVGs — the browser renders the
  // entire viewBox content squeezed into the element dimensions.
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", frameW);
  svg.setAttribute("height", frameH);
  svg.setAttribute("viewBox", `0 0 ${frameW} ${frameH}`);
  svg.style.cssText = `position:absolute; left:${pos.x}px; top:${pos.y}px;`;
  svg.classList.add("surge-control");
  svg.dataset.type = c.type;
  svg.dataset.id = c.id;

  const image = document.createElementNS(svgNS, "image");
  image.setAttribute("href", info.src);
  image.setAttribute("x", -frameCol * frameW);
  image.setAttribute("y", -frameRow * frameH);
  image.setAttribute("width", info.w);
  image.setAttribute("height", info.h);
  svg.appendChild(image);

  const title = document.createElementNS(svgNS, "title");
  title.textContent = c.id;
  svg.appendChild(title);

  container.appendChild(svg);
}

function renderPlaceholder(container, c, pos, size) {
  const color = TYPE_COLORS[c.type] || "#666";
  const div = document.createElement("div");
  div.className = "surge-control surge-placeholder";
  div.title = c.id;
  div.dataset.type = c.type;
  div.dataset.id = c.id;
  div.style.cssText = `
    position:absolute;
    left:${pos.x}px; top:${pos.y}px;
    width:${size.w}px; height:${size.h}px;
    border:1px solid ${color};
    background:${color}22;
    box-sizing:border-box;
    font-size:7px;
    color:${color};
    overflow:hidden;
    white-space:nowrap;
    line-height:${size.h}px;
    text-align:center;
    cursor:default;
  `;
  // Only show label text for larger controls
  if (size.w > 40 && size.h > 10) {
    div.textContent = c.id.split(".").pop();
  }
  container.appendChild(div);
}

function addLegend(container) {
  const legend = document.createElement("div");
  legend.style.cssText = `
    position:absolute; right:4px; bottom:4px;
    background:rgba(0,0,0,0.8); border-radius:4px;
    padding:4px 8px; font:10px monospace; color:#ccc;
    pointer-events:none; z-index:100;
  `;
  const entries = Object.entries(TYPE_COLORS)
    .map(([t, c]) => `<span style="color:${c}">\u25A0</span> ${t}`)
    .join("  ");
  legend.innerHTML = entries;
  container.appendChild(legend);
}

// Tooltip on hover
export function enableTooltips(container) {
  const tip = document.createElement("div");
  tip.style.cssText = `
    display:none; position:fixed; background:#222; color:#ddd;
    padding:4px 8px; font:11px monospace; border-radius:3px;
    pointer-events:none; z-index:999; white-space:pre;
  `;
  document.body.appendChild(tip);

  container.addEventListener("mousemove", (e) => {
    const el = e.target.closest(".surge-control");
    if (el) {
      const { id, type } = el.dataset;
      tip.textContent = `${id}\ntype: ${type}`;
      tip.style.display = "block";
      tip.style.left = `${e.clientX + 12}px`;
      tip.style.top = `${e.clientY + 12}px`;
    } else {
      tip.style.display = "none";
    }
  });
  container.addEventListener("mouseleave", () => { tip.style.display = "none"; });
}
