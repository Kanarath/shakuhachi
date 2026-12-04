// Primitivas de dibujo SVG. Dos estilos: «plano» (línea limpia) y «tinta» (trazo de pincel).
export const T = '#1d1a17';
export const R = '#b5372b';
export const A = '#2f4a6b';
export const BAMBU = '#d6c688';
export const MADERA = '#caa46c';
export const PVC = '#b9bec4';
export const ACERO = '#d8d5cc';
export const PIEL = '#e8c3a0';

const attr = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ');
const base = (w, fill, color) => ({ fill, stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });

export const p = (d, { w = 2, fill = 'none', c = T, extra = {} } = {}) => `<path d="${d}" ${attr({ ...base(w, fill, c), ...extra })}/>`;
export const l = (x1, y1, x2, y2, o) => p(`M${x1} ${y1}L${x2} ${y2}`, o);
export const r = (x, y, w, h, { sw = 2, fill = 'none', c = T, rx = 0 } = {}) => `<rect ${attr({ x, y, width: w, height: h, rx, ...base(sw, fill, c) })}/>`;
export const c = (x, y, rad, { w = 2, fill = 'none', color = T } = {}) => `<circle ${attr({ cx: x, cy: y, r: rad, ...base(w, fill, color) })}/>`;
export const e = (x, y, rx, ry, { w = 2, fill = 'none', color = T } = {}) => `<ellipse ${attr({ cx: x, cy: y, rx, ry, ...base(w, fill, color) })}/>`;
export const tx = (x, y, texto, { s = 14, c: color = T, a = 'middle', b = false, rot = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-size="${s}" fill="${color}" text-anchor="${a}"${b ? ' font-weight="700"' : ''}${rot ? ` transform="rotate(${rot} ${x} ${y})"` : ''}>${texto}</text>`;

const punta = (x, y, ang, color) => {
  const k = (d) => `${x + 8 * Math.cos(ang + d)} ${y + 8 * Math.sin(ang + d)}`;
  return `<path d="M${x} ${y}L${k(0.38)}L${k(-0.38)}Z" fill="${color}"/>`;
};
export function flecha(x1, y1, x2, y2, { c: color = R, w = 2 } = {}) {
  return l(x1, y1, x2, y2, { c: color, w }) + punta(x2, y2, Math.atan2(y1 - y2, x1 - x2), color);
}
// cota horizontal entre x1 y x2 a la altura y
export function cotaH(x1, x2, y, texto, { desde = null, s = 13 } = {}) {
  const lineas = desde === null ? '' : l(x1, desde, x1, y + 4, { w: 0.8, c: A }) + l(x2, desde, x2, y + 4, { w: 0.8, c: A });
  return lineas + l(x1, y, x2, y, { w: 1.2, c: A }) + punta(x1, y, 0, A) + punta(x2, y, Math.PI, A) + tx((x1 + x2) / 2, y - 5, texto, { s, c: A });
}
export function cotaV(y1, y2, x, texto, { s = 13, a = 'start' } = {}) {
  return l(x, y1, x, y2, { w: 1.2, c: A }) + punta(x, y1, Math.PI / 2, A) + punta(x, y2, -Math.PI / 2, A) +
    tx(a === 'start' ? x + 7 : x - 7, (y1 + y2) / 2 + 4, texto, { s, c: A, a });
}
export const nota = (x, y, hx, hy, texto, o = {}) => l(x, y, hx, hy, { w: 1, c: R }) + c(hx, hy, 2.5, { w: 0, fill: R }) + tx(x, y + (y < hy ? -5 : 15), texto, { s: 13, c: R, ...o });

// rayado de corte
export function rayado(x, y, w, h, paso = 8) {
  let s = '';
  for (let i = -h; i < w; i += paso) {
    const x1 = x + Math.max(i, 0), y1 = y + h + Math.min(i, 0);
    const x2 = x + Math.min(i + h, w), y2 = y + Math.max(i + h - w, 0);
    s += l(x1, y1, x2, y2, { w: 0.7 });
  }
  return s;
}

let serie = 0;
export function svg(ancho, alto, contenido, { tinta = false, titulo = '' } = {}) {
  const id = `pincel${++serie}`;
  // el pincel deforma los trazos, nunca las letras: estas van encima, sin filtro
  const textos = tinta ? (contenido.match(/<text[^>]*>.*?<\/text>/g) ?? []).join('') : '';
  if (tinta) contenido = contenido.replace(/<text[^>]*>.*?<\/text>/g, '');
  const cuerpo = tinta
    ? `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter><g filter="url(#${id})">${contenido}</g>${textos}`
    : contenido;
  return `<svg viewBox="0 0 ${ancho} ${alto}" width="${ancho}" role="img" aria-label="${titulo}" font-family="system-ui, sans-serif">${cuerpo}</svg>`;
}
// sello rojo para las láminas de tinta
export const sello = (x, y, kanji) => r(x - 15, y - 15, 30, 30, { fill: R, c: R, rx: 3 }) + tx(x, y + 7, kanji, { s: 19, c: '#fff8ec' });
// viñeta numerada para secuencias
export const num = (x, y, n) => c(x, y, 13, { fill: T }) + tx(x, y + 5, n, { s: 14, c: '#fff8ec', b: true });
