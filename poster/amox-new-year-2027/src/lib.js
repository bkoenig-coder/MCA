// Shared drawing helpers for the AMOX New Year posters and the stage backdrop.
/* ---------- helpers ---------- */
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const f = n => (+n).toFixed(1);
const NS = 'http://www.w3.org/2000/svg';

/* Measure a text run in a given svg with given attributes; returns bbox */
function measure(svg, text, attrs) {
  const t = document.createElementNS(NS, 'text');
  for (const k in attrs) t.setAttribute(k, attrs[k]);
  t.textContent = text;
  t.setAttribute('opacity', '0');
  svg.appendChild(t);
  const b = t.getBBox();
  svg.removeChild(t);
  return b;
}
/* Font size that makes `text` exactly `width` wide */
function fitSize(svg, text, width, attrs, probe = 200) {
  const b = measure(svg, text, { ...attrs, 'font-size': probe });
  return probe * width / b.width;
}
/* Tight ink box of digits/text (uses canvas metrics for real glyph bounds) */
function inkBox(text, font) {
  const c = document.createElement('canvas').getContext('2d');
  c.font = font;
  const m = c.measureText(text);
  return { left: m.actualBoundingBoxLeft, right: m.actualBoundingBoxRight, ascent: m.actualBoundingBoxAscent, descent: m.actualBoundingBoxDescent, width: m.width };
}
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// w/h: the artboard size in user units (do not use 100%, which follows the viewport and breaks tiled renders)
function grainFilter(id, seed, freq = 0.85, w = 1080, h = 1350) {
  return `<filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse">
    <feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="3" seed="${seed}" stitchTiles="stitch"/>
    <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  1.6 0 0 0 -0.3"/>
  </filter>`;
}
function fourPointStar(x, y, s, fill, op = 1) {
  const k = s * 0.22;
  return `<path d="M${f(x)} ${f(y - s)} L${f(x + k)} ${f(y - k)} L${f(x + s)} ${f(y)} L${f(x + k)} ${f(y + k)} L${f(x)} ${f(y + s)} L${f(x - k)} ${f(y + k)} L${f(x - s)} ${f(y)} L${f(x - k)} ${f(y - k)} Z" fill="${fill}" opacity="${op}"/>`;
}

/* Firework with drooping trails (painted look) */
function burstTrails(cx, cy, r, color, n, { w = 3, droop = 0.22, seed = 1, inner = 0.14, op = 1, tip = true, from = 0, to = Math.PI * 2 } = {}) {
  const R = rng(seed); let s = '';
  const full = Math.abs(to - from - Math.PI * 2) < 1e-6;
  for (let i = 0; i < n; i++) {
    const a = from + i / (full ? n : n - 1) * (to - from) + (R() - 0.5) * 0.12;
    const len = r * (0.74 + 0.26 * R());
    const x0 = cx + Math.cos(a) * r * inner, y0 = cy + Math.sin(a) * r * inner;
    const x1 = cx + Math.cos(a) * len, y1 = cy + Math.sin(a) * len + droop * len * len / r;
    const mx = cx + Math.cos(a) * len * 0.62, my = cy + Math.sin(a) * len * 0.62;
    s += `<path d="M${f(x0)} ${f(y0)} Q${f(mx)} ${f(my)} ${f(x1)} ${f(y1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${op}"/>`;
    if (tip) s += `<circle cx="${f(x1)}" cy="${f(y1)}" r="${f(w * 1.25)}" fill="${color}" opacity="${op}"/>`;
  }
  return s;
}
/* Flat screen-print firework: tapered wedges + dots */
function burstFlat(cx, cy, r, color, n, { seed = 1, base = 7, inner = 0.22, op = 1 } = {}) {
  const R = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + (R() - 0.5) * 0.1;
    const len = r * (0.72 + 0.28 * R());
    const ca = Math.cos(a), sa = Math.sin(a), px = -sa, py = ca;
    const bx = cx + ca * r * inner, by = cy + sa * r * inner;
    const tx = cx + ca * len, ty = cy + sa * len;
    s += `<path d="M${f(bx + px * base / 2)} ${f(by + py * base / 2)} L${f(tx)} ${f(ty)} L${f(bx - px * base / 2)} ${f(by - py * base / 2)} Z" fill="${color}" opacity="${op}"/>`;
    s += `<circle cx="${f(cx + ca * (len + r * 0.09))}" cy="${f(cy + sa * (len + r * 0.09))}" r="${f(base * 0.55)}" fill="${color}" opacity="${op}"/>`;
  }
  return s;
}
/* Halftone firework: dots along rays that shrink outward */
// fade(x, y) -> 0..1 (optional) shrinks dots near things that must stay clear, the way a riso screen fades out
// soft: a peony: small trail dots near the centre growing into big stars at the tips; ray starts are staggered
function burstHalftone(cx, cy, r, color, n, { seed = 1, maxDot = 9, step = 15, inner = 0.12, fade = null, soft = false } = {}) {
  const R = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + (R() - 0.5) * 0.08;
    const len = r * (0.7 + 0.3 * R());
    const d0 = soft ? r * inner + R() * step * 1.5 : r * inner;
    for (let d = d0; d < len; d += step) {
      const u = d / len, k = soft ? 0.12 + 0.88 * Math.pow(u, 1.6) : 1 - u;
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
      const rad = (maxDot * Math.pow(k, 0.7) * (0.85 + 0.3 * R()) + 1.2) * (fade ? fade(x, y) : 1);
      if (rad < 1) continue;
      s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}" fill="${color}"/>`;
    }
  }
  return s;
}
/* Halftone disk: rotated grid whose dots shrink toward the edge */
function halftoneDisk(cx, cy, R0, color, { pitch = 22, maxDot = 11, angle = 0.26, fade = null } = {}) {
  let s = '';
  const ca = Math.cos(angle), sa = Math.sin(angle);
  for (let i = -R0; i <= R0; i += pitch) for (let j = -R0; j <= R0; j += pitch) {
    const x = i * ca - j * sa, y = i * sa + j * ca;
    const d = Math.hypot(x, y);
    if (d > R0) continue;
    const rad = maxDot * Math.pow(1 - d / R0, 0.65) * (fade ? fade(cx + x, cy + y) : 1);
    if (rad < 0.8) continue;
    s += `<circle cx="${f(cx + x)}" cy="${f(cy + y)}" r="${f(rad)}" fill="${color}"/>`;
  }
  return s;
}
/* A ger (yurt). x = centre, y = ground line, s = scale (200*s wide) */
function ger(x, y, s, o = {}) {
  const wall = o.wall || '#F6F1E6', roof = o.roof || '#E3DAC6', red = o.red || '#C2273A', blue = o.blue || '#2C4C9C', door = o.door || '#FFB547';
  return `<g transform="translate(${f(x - 100 * s)} ${f(y - 120 * s)}) scale(${s})">
    ${o.shadow ? `<ellipse cx="100" cy="121" rx="112" ry="8" fill="${o.shadow}" opacity=".7"/>` : ''}
    <path d="M15 80 Q55 47 86 35 L114 35 Q145 47 185 80 L180 118 Q100 123 20 118 Z" fill="${wall}"/>
    <path d="M15 80 Q55 47 86 35 L114 35 Q145 47 185 80 Q100 87 15 80 Z" fill="${roof}"/>
    <path d="M15 80 Q100 87 185 80" stroke="${red}" stroke-width="3.2" fill="none"/>
    <path d="M17.5 93 Q100 100 182.5 93" stroke="${blue}" stroke-width="2.4" fill="none"/>
    <path d="M19 105 Q100 112 181 105" stroke="${blue}" stroke-width="2.4" fill="none"/>
    <path d="M88 35 L112 35 L109 29 L91 29 Z" fill="${roof}" stroke="${blue}" stroke-width="1.5"/>
    <rect x="95.5" y="12" width="6" height="18" fill="${o.pipe || '#4B5168'}"/>
    <rect x="85" y="87" width="30" height="33" rx="2" fill="${door}"/>
    <rect x="85" y="87" width="30" height="33" rx="2" fill="none" stroke="${red}" stroke-width="3"/>
  </g>`;
}

