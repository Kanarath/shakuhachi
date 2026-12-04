import { T, R, A, BAMBU, PIEL, p, l, r, c, e, tx, flecha, nota, svg, num, sello } from './lienzo.js';

const piel = { fill: PIEL, w: 2.5 };
// perfil de cabeza mirando a la derecha, centrado en (x, y); boca en (x+52, y+30)
const cabeza = (x, y, giro = 0) => `<g transform="rotate(${giro} ${x - 10} ${y + 45})">` +
  p(`M${x - 20} ${y + 70}C${x - 60} ${y + 40} ${x - 55} ${y - 55} ${x + 10} ${y - 55}C${x + 45} ${y - 55} ${x + 52} ${y - 25} ${x + 48} ${y - 8}L${x + 62} ${y + 14}L${x + 48} ${y + 18}L${x + 52} ${y + 28}L${x + 46} ${y + 31}L${x + 52} ${y + 36}Q${x + 52} ${y + 56} ${x + 30} ${y + 58}L${x + 14} ${y + 60}V${y + 80}`, piel) +
  p(`M${x + 24} ${y - 8}q8 -4 14 0`, { w: 2.5 }) + p(`M${x - 40} ${y - 30}C${x - 25} ${y - 68} ${x + 40} ${y - 68} ${x + 46} ${y - 28}C${x + 10} ${y - 45} ${x - 10} ${y - 25} ${x - 40} ${y - 30}Z`, { fill: T }) + '</g>';
const flautaDiag = (x1, y1, x2, y2) => l(x1, y1, x2, y2, { w: 18, c: T }) + l(x1, y1, x2, y2, { w: 13, c: BAMBU });

export const TOCAR = {
  komuso: () => svg(640, 300,
    c(520, 70, 42, { w: 3 }) +
    p('M0 280Q150 255 300 275T640 262', { w: 4 }) +
    p('M250 275C250 200 270 150 290 130H350C380 160 395 215 400 275Z', { fill: '#3a322c', w: 3 }) +
    p('M286 132C270 100 276 50 320 46C364 50 370 100 354 132Q320 144 286 132Z', { fill: '#cbb57a', w: 3 }) +
    [60, 74, 118].map((y) => p(`M283 ${y}q37 9 74 0`, { w: 1.5 })).join('') + r(296, 84, 48, 22, { fill: '#6e6046', sw: 1.5 }) +
    [300, 310, 320, 330, 340].map((x) => l(x, 84, x, 106, { w: 1 })).join('') +
    flautaDiag(320, 122, 300, 232) + c(316, 170, 10, piel) + c(305, 202, 10, piel) +
    p('M296 150L340 275', { c: '#8a8177', w: 8 }) +
    [70, 110, 140].map((x) => p(`M${x} 276Q${x + 6} 170 ${x - 4} 90`, { c: '#6f7d3c', w: 5 }) + p(`M${x} 130q24 -20 46 -8q-24 4 -46 8z`, { fill: T, w: 1 })).join('') +
    tx(560, 160, '虚', { s: 46 }) + tx(560, 212, '無', { s: 46 }) + tx(560, 264, '僧', { s: 46 }) + sello(600, 40, '禅'),
    { tinta: true, titulo: 'Monje komusō con sombrero de cesta tocando el shakuhachi' }),

  postura: () => svg(660, 340,
    // figura de perfil sentada en silla
    l(120, 120, 120, 312, { w: 6 }) + l(120, 230, 220, 230, { w: 6 }) + l(214, 230, 214, 312, { w: 6 }) +
    p('M150 112Q135 160 148 222H196L188 116Z', { fill: '#3a4a63', w: 3 }) +
    p('M150 222H268Q278 224 276 240L268 308H292', { c: '#3a322c', w: 20 }) +
    cabeza(166, 62) +
    flautaDiag(220, 94, 318, 192) +
    p('M168 130Q176 200 250 160', { c: '#3a4a63', w: 18 }) + c(260, 138, 11, piel) + c(296, 172, 11, piel) +
    l(220, 94, 220, 215, { w: 1.2, c: A, extra: { 'stroke-dasharray': '6 4' } }) + p('M220 150A56 56 0 0 0 260 134', { c: A, w: 1.5 }) + tx(250, 172, '≈ 45°', { c: A, b: true }) +
    l(40, 312, 330, 312, { w: 4 }) +
    ['Espalda recta, hombros sueltos', 'Codos separados un puño', 'La flauta a unos 45° del cuerpo', 'Apoya en la barbilla, sin apretar', 'Practica delante de un espejo'].map((t, i) => num(372, 70 + i * 48, i + 1) + tx(394, 75 + i * 48, t, { a: 'start', s: 15 })).join('') + sello(620, 36, '姿'),
    { tinta: true, titulo: 'Postura sentada: flauta a 45 grados' }),

  manos: () => svg(560, 360,
    r(230, 10, 70, 340, { fill: BAMBU, sw: 3, rx: 10 }) +
    [[80, '4', 'índice izquierdo'], [135, '3', 'anular izquierdo'], [220, '2', 'índice derecho'], [275, '1', 'anular derecho']].map(([y, n, dedo]) =>
      c(265, y, 13, { fill: T }) + tx(212, y + 5, n, { b: true }) + l(282, y, 330, y, { w: 1, c: R }) + tx(338, y + 5, dedo, { a: 'start', c: R })).join('') +
    c(188, 52, 13, { w: 2.5 }) + tx(188, 57, '5', { b: true }) + tx(166, 57, 'pulgar izquierdo (detrás)', { a: 'end', c: R }) +
    r(222, 238, 86, 20, { fill: PIEL, rx: 10 }) + tx(212, 253, 'corazón derecho apoya aquí', { a: 'end' }) +
    r(140, 300, 66, 18, { fill: PIEL, rx: 9 }) + tx(206, 338, 'pulgar derecho, detrás', { a: 'end' }),
    { titulo: 'Qué dedo tapa cada agujero' }),

  embocadura: () => svg(660, 300,
    cabeza(190, 110) +
    flautaDiag(250, 150, 380, 270) +
    p('M243 141Q300 126 360 108', { c: A, w: 4 }) + flecha(300, 126, 368, 105, { c: A, w: 3 }) + tx(374, 100, '≈ 80 % pasa por encima', { a: 'start', c: A }) +
    flecha(248, 144, 300, 190, { c: R, w: 3 }) + tx(312, 190, '≈ 20 % entra', { a: 'start', c: R }) +
    nota(430, 218, 252, 152, 'el filo, a la altura de los labios', { a: 'start' }) +
    tx(430, 260, 'Labios relajados, hueco estrecho', { a: 'start' }) + tx(430, 280, 'Sopla SOBRE el filo', { a: 'start', b: true }) + sello(620, 36, '息'),
    { tinta: true, titulo: 'Embocadura: el aire se parte en el filo' }),

  meri_kari: () => svg(700, 270,
    [['カリ kari', -14, 'barbilla arriba: sube y brilla'], ['normal', 0, 'tu posición de referencia'], ['メリ meri', 16, 'barbilla abajo: baja y vela']].map(([t, g, d], i) => {
      const x = 70 + i * 230;
      return cabeza(x, 90, g) + flautaDiag(x + 62, 122 + g, x + 120, 210 + g) +
        (g ? flecha(x + 80, g < 0 ? 90 : 40, x + 80, g < 0 ? 45 : 90) : '') +
        tx(x + 30, 235, t, { b: true, s: 17 }) + tx(x + 30, 256, d, { s: 12 });
    }).join(''),
    { tinta: true, titulo: 'Kari, posición normal y meri' }),

  columnas: () => svg(560, 280,
    [['レ', 'ツ', 'ロ'], ['チ', 'レ', 'ツ'], ['リ', 'チ', 'レ']].map((col, i) => {
      const x = 350 - i * 80;
      return l(x - 36, 40, x - 36, 240, { w: 1 }) + col.map((k, j) => tx(x, 85 + j * 62, k, { s: 34 })).join('') + num(x, 22, i + 1);
    }).join('') + flecha(390, 262, 150, 262) + flecha(440, 60, 440, 220) + tx(452, 140, 'de arriba abajo', { a: 'start', c: R }) + tx(270, 276, 'columnas de derecha a izquierda', { c: R, s: 12 }),
    { titulo: 'La partitura se lee de arriba abajo y de derecha a izquierda' }),

  duraciones: () => svg(640, 190,
    [['negra · 1', ''], ['corchea · ½', '1'], ['semicorchea · ¼', '2'], ['blanca · 2', 'larga'], ['silencio', '○']].map(([t, m], i) => {
      const x = 60 + i * 128;
      return tx(x, 80, m === '○' ? '○' : 'レ', { s: 40 }) +
        (m === '1' || m === '2' ? l(x + 28, 45, x + 28, 92, { w: 3 }) : '') + (m === '2' ? l(x + 36, 45, x + 36, 92, { w: 3 }) : '') +
        (m === 'larga' ? l(x, 96, x, 140, { w: 3 }) : '') + tx(x, 172, t, { s: 13 });
    }).join(''),
    { titulo: 'Duraciones: las rayas a la derecha acortan la nota' }),
};
