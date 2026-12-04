import { T, R, A, BAMBU, MADERA, ACERO, PIEL, p, l, r, c, e, tx, flecha, cotaH, cotaV, nota, rayado, svg, sello, num } from './lienzo.js';

const nudo = (x, y1, y2) => p(`M${x} ${y1 - 3}q6 ${(y2 - y1) / 2 + 3} 0 ${y2 - y1 + 6}`, { w: 2.5 }) + p(`M${x + 5} ${y1 - 1}q5 ${(y2 - y1) / 2} 0 ${y2 - y1 + 2}`, { w: 1 });
// caña acostada: boca a la izquierda, raíz acampanada a la derecha
const cana = (x, y, largo, alto, nudos, color = BAMBU) =>
  p(`M${x} ${y}L${x + largo * 0.82} ${y}Q${x + largo * 0.95} ${y} ${x + largo} ${y - alto * 0.22}L${x + largo} ${y + alto * 1.2}Q${x + largo * 0.95} ${y + alto} ${x + largo * 0.82} ${y + alto}L${x} ${y + alto}Z`, { fill: color, w: 2.5 }) +
  nudos.map((f) => nudo(x + largo * f, y, y + alto)).join('');
const raicillas = (x, y) => Array.from({ length: 11 }, (_, i) => c(x - 8 - (i % 3) * 9, y + i * 4.4, 1.6, { fill: T, w: 0 })).join('');

export const BAMBUES = {
  bosque: () => {
    const tallo = (x, w, d) => p(`M${x} 292Q${x + d / 2} 150 ${x + d} 8`, { w, c: '#6f7d3c' }) +
      [60, 130, 200, 262].map((y) => l(x - w / 2 + (d * (292 - y)) / 300, y, x + w / 2 + 2 + (d * (292 - y)) / 300, y - 2, { w: 3 })).join('') +
      [45, 120].map((y) => p(`M${x + d * 0.7} ${y}q30 -22 62 -14q-32 6 -62 14zM${x + d * 0.7} ${y}q-34 -4 -52 14q28 -2 52 -14z`, { fill: T, w: 1 })).join('');
    return svg(620, 300, tallo(90, 22, 14) + tallo(170, 15, -10) + tallo(250, 28, 6) +
      p('M0 292Q160 280 330 294T620 288', { w: 4 }) +
      p('M244 292l-18 -4M256 292l20 2', { w: 3, c: R }) + nota(380, 238, 266, 268, 'Cortar aquí abajo: la raíz forma el pie', { a: 'start' }) +
      tx(470, 90, '冬', { s: 70 }) + tx(470, 125, 'en invierno', { s: 18 }) + sello(578, 40, '竹'), { tinta: true, titulo: 'Bosque de bambú: se corta en invierno por la base' });
  },

  elegir: () => svg(720, 230,
    cana(60, 80, 580, 58, [0.02, 0.2, 0.37, 0.53, 0.67, 0.79, 0.89]) + raicillas(660, 78) +
    [0.89, 0.79, 0.67, 0.53, 0.37, 0.2, 0.02].map((f, i) => num(63 + 580 * f, 60, i + 1)).join('') +
    cotaH(60, 640, 190, '545 mm para un 1.8 (Re)', { desde: 155 }) +
    tx(60, 28, 'Boca (arriba)', { a: 'start', b: true }) + tx(640, 28, 'Raíz (pie)', { a: 'end', b: true }),
    { titulo: 'Pieza de bambú de siete nudos' }),

  aburanuki: () => svg(640, 280,
    r(130, 190, 380, 60, { fill: '#8a8177', rx: 6, sw: 3 }) +
    Array.from({ length: 22 }, (_, i) => e(150 + i * 16.5, 192 - (i % 3) * 5, 10, 8, { fill: i % 2 ? R : '#3a2f28' })).join('') +
    [200, 260, 330, 400, 450].map((x) => p(`M${x} 168q-10 -16 2 -26q10 -10 -2 -24`, { c: R, w: 2.5 })).join('') +
    `<g transform="rotate(-4 320 100)">${cana(110, 80, 420, 36, [0.1, 0.35, 0.6, 0.84])}</g>` +
    p('M74 120q-18 -26 6 -48M68 72l14 -2 -2 14', { c: R, w: 3 }) + tx(60, 148, 'girar sin parar', { c: R, a: 'start' }) +
    p('M505 40q44 -4 58 26q-26 22 -62 6z', { fill: '#fbf6ea', w: 2.5 }) + tx(540, 28, 'trapo: limpia el aceite que suda') +
    tx(320, 272, 'Brasas a unos 20 cm · aire libre', { s: 15 }) + sello(600, 245, '油'),
    { tinta: true, titulo: 'Quitar el aceite del bambú sobre brasas' }),

  secado: () => svg(640, 260,
    c(80, 60, 30, { fill: '#e9b44c', w: 3 }) + Array.from({ length: 10 }, (_, i) => l(80 + 40 * Math.cos(i * 0.628), 60 + 40 * Math.sin(i * 0.628), 80 + 55 * Math.cos(i * 0.628), 60 + 55 * Math.sin(i * 0.628), { w: 3 })).join('') +
    [150, 178, 206].map((x, i) => `<g transform="rotate(${-8 + i * 3} ${x} 220)">${r(x, 40, 17, 180, { fill: BAMBU, rx: 4 })}${[70, 110, 150, 190].map((y) => l(x, y, x + 17, y, { w: 3 })).join('')}</g>`).join('') +
    l(120, 225, 260, 225, { w: 5 }) + tx(180, 250, '1 · Sol de invierno: semanas') +
    flecha(285, 130, 345, 130) +
    p('M370 90L490 30L610 90V225H370Z', { w: 3 }) + [110, 140, 170, 200].map((y) => r(390, y, 200, 14, { fill: BAMBU, rx: 4 }) + l(420, y + 22, 560, y + 22, { w: 1 })).join('') +
    tx(490, 80, '日陰') + tx(490, 250, '2 · Sombra ventilada: de 1 a 5 años'),
    { tinta: true, titulo: 'Secado: primero al sol y luego a la sombra' }),

  corte: () => svg(660, 240,
    r(40, 96, 560, 56, { fill: BAMBU, sw: 2.5 }) + nudo(150, 96, 152) + l(40, 124, 600, 124, { c: R, w: 1.5, extra: { 'stroke-dasharray': '7 5' } }) +
    l(112, 62, 112, 186, { c: T, w: 2, extra: { 'stroke-dasharray': '3 4' } }) +
    r(98, 24, 28, 54, { fill: ACERO }) + p('M98 78l4 8 4 -8 4 8 4 -8 4 8 4 -8 4 8', { w: 1.5 }) + r(88, 4, 48, 22, { fill: MADERA, rx: 8 }) +
    nota(250, 50, 360, 124, 'Línea central: alinea boca y agujeros', { a: 'start' }) +
    cotaH(112, 150, 200, '3 mm o más sobre el 7.º nudo', { desde: 160 }) +
    tx(112, 232, 'Primero marca con cuchilla; luego sierra girando la caña', { a: 'start' }),
    { titulo: 'Corte del extremo superior por encima del nudo' }),

  anima: () => {
    // perfil del interior: mm desde la boca → diámetro interior
    const perfil = [[0, 20], [150, 18], [300, 16], [420, 14.5], [490, 15.5], [545, 18]];
    const X = (mm) => 60 + mm, Y = (d) => (d / 2) * 4;
    const sup = perfil.map(([x, d]) => `${X(x)} ${110 - Y(d)}`).join('L');
    const inf = [...perfil].reverse().map(([x, d]) => `${X(x)} ${110 + Y(d)}`).join('L');
    return svg(680, 230,
      r(60, 52, 545, 116, { fill: BAMBU }) + p(`M${sup}L${inf}Z`, { fill: '#fffdf6', w: 2 }) + l(40, 110, 630, 110, { w: 0.8, c: A, extra: { 'stroke-dasharray': '12 4 2 4' } }) +
      [[0, '20'], [420, '14,5'], [545, '18']].map(([x, d]) => cotaV(110 - Y(parseFloat(d.replace(',', '.'))), 110 + Y(parseFloat(d.replace(',', '.'))), X(x) + (x ? -3 : 3), `Ø ${d}`, { a: x ? 'end' : 'start' })).join('') +
      cotaH(60, 605, 205, '545 mm', { desde: 172 }) + tx(60, 30, 'Boca', { a: 'start', b: true }) + tx(605, 30, 'Pie', { a: 'end', b: true }) +
      tx(340, 30, 'Interior orientativo (grosor muy exagerado)'),
      { titulo: 'Perfil interior: de 20 mm en la boca a 14,5 mm antes del agujero 1' });
  },

  nudos: () => svg(660, 270,
    r(190, 70, 440, 90, { fill: BAMBU, sw: 3 }) + r(190, 90, 440, 50, { fill: '#fffdf6' }) +
    [300, 420].map((x) => r(x, 90, 16, 15, { fill: BAMBU }) + r(x, 125, 16, 15, { fill: BAMBU })).join('') + r(540, 90, 16, 50, { fill: BAMBU }) +
    l(70, 115, 500, 115, { w: 8 }) + r(470, 104, 66, 22, { fill: ACERO }) + Array.from({ length: 7 }, (_, i) => l(476 + i * 9, 104, 483 + i * 9, 126, { w: 1.5 })).join('') +
    r(30, 100, 70, 30, { fill: MADERA, rx: 12 }) +
    p('M60 80q26 -26 52 0M112 80l-12 -2 10 -10', { c: R, w: 3 }) + tx(80, 52, 'girar', { c: R }) +
    flecha(110, 160, 175, 160) + tx(120, 182, 'poco a poco', { c: R }) +
    nota(330, 220, 308, 134, 'nudo ya abierto', { a: 'middle' }) + nota(500, 220, 548, 138, 'siguiente nudo', { a: 'middle' }) +
    r(170, 158, 40, 40, { fill: MADERA }) + r(590, 158, 40, 40, { fill: MADERA }) + tx(400, 255, 'Saca el serrín a menudo y trabaja desde los dos extremos'),
    { titulo: 'Abrir los nudos con una escofina en varilla' }),

  prueba_papel: () => svg(640, 220,
    r(60, 60, 520, 90, { fill: BAMBU, sw: 3 }) + r(60, 82, 520, 46, { fill: '#fffdf6' }) +
    r(250, 82, 50, 7, { fill: '#cfd8e3', c: A }) + nota(275, 36, 275, 84, 'parche de papel húmedo (≈ 2×2 cm)') +
    l(20, 105, 262, 96, { w: 3, c: MADERA }) + r(250, 90, 26, 12, { fill: '#f3d9a0' }) +
    nota(430, 190, 360, 128, 'Prueba antes de rellenar o rebajar', { a: 'start' }),
    { titulo: 'Probar el efecto de un cambio en el interior con papel mojado' }),

  seccion_agujero: () => svg(620, 250,
    [0, 1, 2].map((i) => {
      const x = 40 + i * 200;
      const forma = [`M${x + 60} 80V120M${x + 100} 80V120`, `M${x + 60} 80L${x + 46} 120M${x + 100} 80L${x + 114} 120`, `M${x + 52} 80L${x + 60} 90V120M${x + 108} 80L${x + 100} 90V120`][i];
      const hueco = [`M${x + 60} 80H${x + 100}V120H${x + 60}Z`, `M${x + 60} 80H${x + 100}L${x + 114} 120H${x + 46}Z`, `M${x + 52} 80H${x + 108}L${x + 100} 90V120H${x + 60}V90Z`][i];
      return r(x, 80, 160, 40, { fill: BAMBU }) + p(hueco, { fill: '#fffdf6', w: 0 }) + p(forma, { w: 3 }) +
        tx(x + 80, 160, ['Recto', 'Socavado', 'Borde biselado'][i], { b: true }) +
        tx(x + 80, 182, ['punto de partida', 'sube algo la nota', 'más cómodo al dedo'][i], { s: 12 });
    }).join('') + tx(310, 40, 'Corte a través de un agujero (dentro del tubo, abajo)'),
    { titulo: 'Tres perfiles de agujero' }),

  taladrar: () => svg(640, 330,
    p('M120 250L160 215L200 250ZM430 250L470 215L510 250Z', { fill: MADERA, w: 2.5 }) + r(90, 250, 450, 30, { fill: MADERA }) +
    r(60, 180, 520, 52, { fill: BAMBU, sw: 3, rx: 6 }) + nudo(210, 180, 232) + nudo(460, 180, 232) +
    r(316, 168, 10, 14, { fill: T }) +
    l(321, 168, 321, 128, { w: 7 }) + p('M321 128H375V80H321V48', { w: 8 }) + r(362, 88, 26, 34, { fill: MADERA, rx: 8 }) + e(321, 40, 30, 11, { fill: MADERA }) +
    p('M410 66q30 38 0 76M410 142l2 -14 11 8', { c: R, w: 3 }) + tx(440, 108, 'girar despacio', { c: R, a: 'start' }) +
    flecha(250, 40, 250, 100) + tx(244, 30, 'poca presión', { c: R }) +
    l(321, 20, 321, 300, { w: 1, c: A, extra: { 'stroke-dasharray': '6 4' } }) + tx(332, 305, 'vertical y al centro', { c: A, a: 'start' }) +
    tx(90, 305, 'cuna en V acolchada', { a: 'start' }),
    { tinta: true, titulo: 'Taladrar un agujero con berbiquí sobre una cuna en V' }),

  secuencia_agujero: () => svg(680, 190,
    ['Marca con punzón', 'Guía de 3 mm', 'Broca hasta 8 mm', 'Lima hasta afinar'].map((t, i) => {
      const x = 90 + i * 165;
      return r(x - 62, 40, 124, 70, { fill: BAMBU, rx: 8 }) + num(x - 55, 30, i + 1) +
        [c(x, 75, 3, { fill: T }) + l(x, 75, x + 28, 20, { w: 5 }), c(x, 75, 6, { fill: T }), c(x, 75, 15, { fill: T }), c(x, 75, 19, { fill: T }) + l(x + 10, 70, x + 55, 40, { w: 6, c: '#8d8a80' })][i] +
        tx(x, 138, t, { b: true });
    }).join('') + tx(340, 172, 'La cinta de carrocero sobre la zona evita que la piel del bambú se astille'),
    { titulo: 'Secuencia para abrir un agujero a mano' }),

  utaguchi_lado: () => svg(640, 330,
    // corte longitudinal del extremo superior
    p('M150 100L174 58H190V300H150Z', { fill: BAMBU, w: 2.5 }) + p('M420 58H460V300H420Z', { fill: BAMBU, w: 2.5 }) +
    rayado(150, 105, 40, 195) + rayado(420, 62, 40, 238) +
    l(150, 100, 190, 128, { w: 0 }) +
    p('M150 100L186 58', { c: R, w: 4 }) + nota(60, 52, 166, 80, 'bisel exterior', { a: 'start' }) +
    nota(260, 34, 189, 59, 'filo (歌口)', { a: 'start' }) +
    l(186, 58, 186, 200, { w: 1, c: A, extra: { 'stroke-dasharray': '5 4' } }) +
    p('M186 108A50 50 0 0 1 154 96', { c: A, w: 1.5 }) + tx(130, 130, '≈ 30°', { c: A, b: true }) +
    cotaH(190, 420, 190, 'interior ≈ 20 mm') + tx(130, 280, 'delante', { a: 'end' }) + tx(480, 280, 'detrás (barbilla)', { a: 'start' }) +
    flecha(40, 20, 168, 56, { c: A }) + tx(30, 14, 'aire', { c: A, a: 'start' }),
    { titulo: 'Corte lateral del utaguchi con bisel de unos 30 grados' }),

  utaguchi_frente: () => svg(560, 260,
    p('M160 70H220Q280 118 340 70H400V240H160Z', { fill: BAMBU, w: 3 }) + p('M220 70Q280 118 340 70', { c: R, w: 4 }) +
    cotaH(220, 340, 40, '15 mm', { desde: 66 }) + cotaV(70, 94, 450, '4 mm de hondo') + l(345, 70, 455, 70, { w: 0.8, c: A }) + l(285, 94, 455, 94, { w: 0.8, c: A }) +
    cotaH(160, 400, 215, 'diámetro exterior 32–35 mm') + tx(280, 160, 'visto desde delante'),
    { titulo: 'Utaguchi visto de frente: 15 mm de ancho y 4 de hondo' }),

  utaguchi_pasos: () => svg(720, 220,
    ['Cortar plano', 'Serrar en oblicuo', 'Aplanar la cara', 'Abrir el arco'].map((t, i) => {
      const x = 30 + i * 175;
      const forma = [`M${x} 60H${x + 120}V170H${x}Z`, `M${x} 60H${x + 120}V170H${x}Z`, `M${x} 88L${x + 24} 60H${x + 120}V170H${x}Z`, `M${x} 88L${x + 24} 60H${x + 40}Q${x + 62} 84 ${x + 84} 60H${x + 120}V170H${x}Z`][i];
      const extra = [l(x - 10, 60, x + 130, 60, { c: R, w: 3 }), l(x - 8, 98, x + 36, 46, { c: R, w: 3 }), l(x - 14, 82, x + 22, 40, { w: 9, c: '#8d8a80' }), e(x + 62, 56, 15, 15, { color: '#8d8a80', w: 6 })][i];
      return p(forma, { fill: BAMBU, w: 2.5 }) + extra + num(x + 6, 24, i + 1) + tx(x + 60, 198, t, { b: true });
    }).join(''),
    { titulo: 'Cuatro pasos para el utaguchi simple' }),

  inserto: () => svg(660, 270,
    ['Kinko 琴古', 'Tozan 都山'].map((t, i) => {
      const x = 60 + i * 320;
      const pieza = i === 0 ? `M${x + 94} 66H${x + 186}L${x + 160} 150H${x + 120}Z` : `M${x + 88} 66H${x + 192}Q${x + 188} 140 ${x + 140} 146Q${x + 92} 140 ${x + 88} 66Z`;
      return p(`M${x + 30} 66H${x + 108}Q${x + 140} 90 ${x + 172} 66H${x + 250}V220H${x + 30}Z`, { fill: BAMBU, w: 2.5 }) +
        p(pieza, { fill: '#3a322c', w: 2.5 }) + p(`M${x + 108} 66Q${x + 140} 90 ${x + 172} 66`, { fill: '#fffdf6', w: 2 }) +
        tx(x + 140, 245, t, { b: true, s: 16 }) + tx(x + 140, 180, i ? 'media luna' : 'trapecio (cola de milano)', { s: 13 });
    }).join('') + tx(330, 30, 'El inserto de asta o acrílico se encaja sin holgura y luego se enrasa'),
    { titulo: 'Formas del inserto Kinko y Tozan' }),

  barbilla: () => svg(690, 280,
    p('M200 90L226 60H244V260H200Z', { fill: BAMBU, w: 2.5 }) + p('M360 100L400 76V260H360Z', { fill: BAMBU, w: 2.5 }) + p('M360 60H400V76L360 100Z', { fill: 'none', c: R, w: 1.5, extra: { 'stroke-dasharray': '5 4' } }) +
    p('M360 100L400 76', { c: R, w: 4 }) + nota(470, 40, 382, 87, 'caída hacia atrás ≈ 10 mm', { a: 'start' }) +
    p('M470 120Q430 110 396 82', { c: PIEL, w: 16 }) + tx(486, 150, 'aquí apoya la barbilla', { a: 'start' }) +
    tx(180, 60, 'filo', { a: 'end' }),
    { titulo: 'Rebaje trasero donde apoya la barbilla' }),

  atado: () => svg(700, 200,
    ['Lazo tumbado', 'Vueltas apretadas', 'Pasar el cabo', 'Tirar y cortar'].map((t, i) => {
      const x = 25 + i * 172;
      let s = r(x, 60, 140, 60, { fill: BAMBU, rx: 4 });
      if (i === 0) s += p(`M${x + 20} 74H${x + 100}q14 8 0 16H${x + 36}`, { c: R, w: 3 });
      if (i >= 1) s += Array.from({ length: i === 1 ? 5 : 9 }, (_, k) => l(x + 34 + k * 8, 58, x + 34 + k * 8, 122, { c: R, w: 4 })).join('');
      if (i === 2) s += p(`M${x + 98} 122q4 30 20 20q10 -10 -6 -18`, { c: R, w: 3 });
      if (i === 3) s += flecha(x + 36, 90, x - 6, 90, { c: A }) + flecha(x + 104, 90, x + 146, 90, { c: A });
      return s + num(x + 8, 32, i + 1) + tx(x + 70, 168, t, { b: true });
    }).join(''),
    { titulo: 'Atado con hilo ocultando los cabos' }),

  afinar: () => svg(700, 230,
    r(40, 90, 580, 40, { fill: BAMBU, rx: 4 }) +
    [[121, '1', 'Fa4'], [175.5, '2', 'Sol4'], [227.5, '3', 'La4'], [283.5, '4', 'Do5*'], [319.5, '5', 'pulgar']].map(([d, n, nombre]) => {
      const x = 620 - d * 1.06;
      return c(x, 110, 9, { fill: n === '5' ? 'none' : T }) + tx(x, 72, `${n}.º`, { b: true }) + tx(x, 156, nombre, { c: R, b: true });
    }).join('') + flecha(600, 190, 250, 190) + tx(430, 214, 'Se afina de pie a boca: agujero 1 primero', { c: R }) + tx(660, 115, 'Re4', { b: true, c: R }) + tx(640, 72, 'pie') + tx(40, 72, 'boca', { a: 'start' }),
    { titulo: 'Orden de afinación de los agujeros' }),
};
