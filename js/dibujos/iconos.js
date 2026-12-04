// Dibujos de las herramientas, a trazo de tinta. Lienzo 200×110.
const T = '#1d1a17';
const R = '#b5372b';
const MADERA = '#c9a36a';
const ACERO = '#d8d5cc';
const t = (d, w = 3.5, fill = 'none', color = T) => `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const c = (x, y, r, fill = 'none', w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${T}" stroke-width="${w}"/>`;
const rect = (x, y, w, h, fill = 'none', rx = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${T}" stroke-width="3"/>`;
const dientes = (x1, x2, y, paso, alto) => {
  let d = `M${x1} ${y}`;
  for (let x = x1; x + paso <= x2; x += paso) d += ` l${paso / 2} ${alto} l${paso / 2} ${-alto}`;
  return t(d, 2);
};
const rayas = (x1, x2, y1, y2, paso) => {
  let s = '';
  for (let x = x1; x < x2; x += paso) s += t(`M${x} ${y2} l${paso * 0.7} ${y1 - y2}`, 1.3);
  return s;
};

const ICONOS = {
  berbiqui: () => t('M20 55 H62 V22 H118 V55 H158', 6) + rect(76, 14, 28, 16, MADERA, 7) + c(14, 55, 11, MADERA) + rect(156, 46, 20, 18, ACERO) + t('M176 55 H194 l-4 -4 m4 4 l-4 4', 3),
  taladro: () => t('M24 55 H150', 6) + c(88, 55, 32, 'none', 4) + c(88, 55, 6, R) + t('M88 55 L112 33 h16', 4) + rect(128, 27, 22, 11, MADERA, 5) + rect(8, 46, 24, 18, MADERA, 8) + rect(150, 47, 20, 16, ACERO) + t('M170 55 H194', 3),
  broca: () => [28, 55, 82].map((y, i) => rect(10, y - 4, 44, 8, ACERO) + t(`M54 ${y} H${150 + i * 14}`, 8 - i) + rayas(58, 140 + i * 14, y - 5, y + 5, 14) + t(`M${150 + i * 14} ${y - 6} l5 4 11 2 -11 2 -5 4z`, 2, T)).join(''),
  brocalarga: () => rect(6, 50, 26, 10, ACERO) + t('M32 55 H180', 5) + rayas(110, 176, 50, 60, 11) + t('M180 49 l5 4 10 2 -10 2 -5 4z', 2, T) + t('M32 80 H190', 1.5, 'none', R) + `<text x="100" y="98" font-size="14" fill="${R}" text-anchor="middle">300 mm</text>`,
  pinvise: () => rect(20, 44, 90, 22, ACERO, 8) + rayas(36, 92, 46, 64, 8) + c(14, 55, 9, MADERA) + t('M110 47 L140 52 V58 L110 63z', 3, ACERO) + t('M140 55 H188', 2.5),
  escariador: () => t('M52 14 V96', 9) + t('M52 55 H80', 8) + t('M80 44 L192 53 V57 L80 66z', 3, ACERO) + t('M86 50 L188 54 M86 60 L188 56', 1.5),
  escofina: () => rect(8, 42, 54, 26, MADERA, 12) + t('M62 46 H180 q16 9 0 18 H62z', 3, ACERO) + [76, 96, 116, 136, 156].map((x) => t(`M${x} 50 l5 5 M${x + 9} 58 l5 5`, 2.5)).join(''),
  lima: () => [26, 55, 84].map((y, i) => rect(10, y - 6, 62, 12, i === 1 ? R : ACERO, 6) + t(`M72 ${y - 4} L190 ${y} L72 ${y + 4}z`, 2.5, ACERO)).join(''),
  ingletadora: () => t('M20 70 H180 V98 H20z', 3, MADERA) + t('M55 58 V98 M72 58 V98 M122 98 L148 58 M139 98 L165 58', 2) + t('M30 26 H150 V52 H30z', 3, ACERO) + rect(30, 18, 120, 10, T) + rect(150, 20, 40, 22, MADERA, 9) + dientes(32, 148, 52, 9, 7),
  japonesa: () => t('M96 38 L190 30 V76 L96 68z', 3, ACERO) + dientes(98, 188, 71, 7, 7) + rect(6, 46, 92, 14, MADERA, 7) + [20, 30, 40, 50, 60].map((x) => t(`M${x} 46 l6 14`, 1.5)).join(''),
  cuchillo: () => rect(12, 44, 100, 22, MADERA, 10) + rect(108, 46, 12, 18, ACERO) + t('M120 46 H160 L192 64 H120z', 3, ACERO),
  punzon: () => t('M20 42 q30 -14 52 6 v14 q-22 20 -52 6 q-14 -13 0 -26z', 3, MADERA) + rect(72, 48, 12, 14, ACERO) + t('M84 52 L190 55 L84 58z', 2.5, ACERO),
  calibre: () => t('M20 42 H190 V58 H20z', 3, ACERO) + t('M20 42 V96 L34 82 V58 M70 42 V96 L56 82 V58', 3, ACERO) + rect(56, 34, 46, 30, ACERO) + Array.from({ length: 16 }, (_, i) => t(`M${108 + i * 5} 42 v${i % 5 ? 5 : 9}`, 1.4)).join('') + `<text x="79" y="54" font-size="11" fill="${T}" text-anchor="middle">25.0</text>`,
  sargento: () => t('M40 12 V100', 7) + t('M40 20 H130 V34', 6) + t('M40 84 H130 V68', 6) + rect(116, 34, 28, 8, ACERO) + rect(116, 60, 28, 8, ACERO) + rect(22, 100, 36, 9, MADERA),
  lija: () => t('M30 20 L150 12 L170 90 L50 100z', 3, '#e2c9a0') + Array.from({ length: 40 }, (_, i) => c(55 + ((i * 37) % 90), 28 + ((i * 23) % 58), 1.2, T, 0)).join('') + `<text x="100" y="62" font-size="20" fill="${R}" text-anchor="middle">400</text>`,
  gubia: () => [30, 76].map((y, i) => rect(8, y - 11, 70, 22, MADERA, 11) + rect(78, y - 8, 10, 16, ACERO) + t(`M88 ${y - 5 - i * 2} H180 q16 ${5 + i * 2} 0 ${10 + i * 4} H88z`, 3, ACERO) + t(`M100 ${y} H182`, 1.5)).join(''),
  bastren: () => t('M10 52 q30 -16 62 -6 h56 q32 -10 62 6 q-30 18 -62 8 h-56 q-32 10 -62 -8z', 3, MADERA) + rect(76, 46, 48, 14, ACERO) + t('M80 60 H120', 4) + c(86, 52, 3) + c(114, 52, 3),
  bote: () => rect(52, 32, 70, 70, ACERO, 8) + rect(70, 14, 34, 18, T) + rect(52, 52, 70, 30, '#fbf6ea', 0) + t('M68 68 h38', 3, 'none', R) + t('M146 100 q-12 -22 0 -42 q12 20 0 42z', 3, MADERA),
  hilo: () => rect(62, 14, 76, 12, MADERA) + rect(62, 86, 76, 12, MADERA) + rect(72, 26, 56, 60, R, 8) + [36, 46, 56, 66, 76].map((y) => t(`M73 ${y} q28 8 54 0`, 1.5)).join('') + t('M128 60 q40 6 36 28 t24 12', 2.5, 'none', R),
  tubo: () => t('M24 38 H170 M24 78 H170', 4) + `<ellipse cx="24" cy="58" rx="9" ry="20" fill="${ACERO}" stroke="${T}" stroke-width="3"/><ellipse cx="24" cy="58" rx="5" ry="14" fill="${T}"/>` + t('M170 38 q14 20 0 40', 4) + `<text x="104" y="63" font-size="14" fill="${T}" text-anchor="middle">PN16 · Ø25</text>`,
  bambu: () => t('M10 42 Q100 34 188 46 L186 78 Q100 68 10 82z', 3, '#c7bd72') + [46, 90, 132, 164].map((x) => t(`M${x} 39 q6 18 0 38 M${x + 6} 39 q6 18 0 38`, 2.5)).join('') + t('M10 62 q-8 8 -4 20 M14 80 q0 12 8 16 M24 80 q6 8 16 10', 2),
  liston: () => t('M16 48 L150 30 L186 46 L52 66z', 3, '#dcbd88') + t('M16 48 V70 L52 90 V66 M52 90 L186 68 V46', 3, MADERA) + t('M40 48 q50 -14 112 -12 M56 56 q60 -12 108 -12', 1.5),
  garibo: () => t('M8 55 H150', 5) + t('M120 46 H184 q12 9 0 18 H120z', 3, ACERO) + dientes(124, 180, 46, 8, -7) + dientes(124, 180, 64, 8, 7) + rect(8, 46, 34, 18, MADERA, 9),
  barrena: () => t('M24 20 V90', 12, 'none', MADERA) + t('M24 20 V90', 2) + t('M30 55 H150', 6) + t('M150 55 q8 -10 16 0 t16 0 l12 0', 4),
  cuerno: () => t('M16 88 Q40 10 120 22 Q168 30 190 12 Q172 66 116 50 Q60 36 46 94z', 3, '#4a413a') + t('M40 76 Q62 30 118 34', 1.5, 'none', ACERO) + rect(126, 70, 56, 28, '#4a413a') + t('M140 70 l14 18 14 -18', 2, 'none', ACERO),
};

export const iconoHerramienta = (id) =>
  `<svg viewBox="0 0 200 110" role="img" aria-label="Dibujo de la herramienta">${(ICONOS[id] ?? ICONOS.tubo)()}</svg>`;

// Esquema de digitación: agujeros [5 (pulgar), 4, 3, 2, 1] con 0 tapado, 1 abierto, 0.5 medio.
export function agujerosSVG(agujeros) {
  const circulo = (v, x, y) => {
    const base = `<circle cx="${x}" cy="${y}" r="9" fill="${v === 0 ? T : '#fffdf6'}" stroke="${T}" stroke-width="2.5"/>`;
    return v > 0 && v < 1 ? `${base}<path d="M${x - 9} ${y} a9 9 0 0 0 18 0z" fill="${T}"/>` : base;
  };
  const [p, h4, h3, h2, h1] = agujeros;
  return `<svg viewBox="0 0 60 150" role="img" aria-label="Agujeros: pulgar, 4, 3, 2, 1">
    <rect x="22" y="2" width="30" height="146" rx="9" fill="#dccf9a" stroke="${T}" stroke-width="2"/>
    ${circulo(p, 10, 22)}${circulo(h4, 37, 40)}${circulo(h3, 37, 68)}${circulo(h2, 37, 96)}${circulo(h1, 37, 122)}</svg>`;
}
