import { T, R, A, BAMBU, MADERA, ACERO, PIEL, PVC, p, l, r, c, e, tx, flecha, cotaH, cotaV, nota, rayado, svg, num, sello } from './lienzo.js';

const hueco = '#fffdf6';

export const PVC_MADERA = {
  pvc_tubo: () => svg(620, 260,
    c(150, 130, 100, { w: 3, fill: PVC }) + c(150, 130, 82, { w: 3, fill: hueco }) +
    cotaH(50, 250, 130, '25 mm exterior') + cotaH(68, 232, 175, '21,2 mm interior') +
    nota(300, 50, 220, 60, 'pared 1,9 mm (PN16)', { a: 'start' }) +
    r(300, 110, 290, 100, { rx: 6 }) + tx(445, 140, 'Busca impreso en el tubo:', { b: true }) + tx(445, 168, 'PVC-U · 25 × 1,9 · PN16') + tx(445, 192, 'UNE-EN ISO 1452'),
    { titulo: 'Sección del tubo de PVC de presión de 25 por 1,9' }),

  pvc_cortar: () => svg(640, 210,
    r(40, 90, 560, 44, { fill: PVC, sw: 3 }) + r(470, 88, 26, 48, { fill: '#f3e5b5' }) + l(496, 56, 496, 168, { c: R, w: 2.5 }) +
    nota(420, 40, 478, 96, 'una vuelta de cinta marca el corte recto', { a: 'end' }) +
    cotaH(40, 496, 180, 'cortar a 548 mm (sobra para afinar)', { desde: 140 }),
    { titulo: 'Cortar el tubo con sobrante' }),

  pvc_centro: () => svg(660, 250,
    r(40, 60, 420, 46, { fill: PVC, sw: 3 }) + l(20, 83, 490, 83, { c: R, w: 2 }) + c(20, 83, 5, { fill: T }) + c(490, 83, 5, { fill: T }) +
    tx(250, 40, 'Hilo tenso = línea central delantera') +
    r(80, 160, 300, 26, { fill: hueco }) + l(230, 150, 230, 196, { c: R, w: 2, extra: { 'stroke-dasharray': '4 3' } }) +
    cotaH(80, 380, 215, 'tira = perímetro (78,5 mm)') + tx(420, 168, 'Dóblala por la mitad:', { a: 'start', b: true }) + tx(420, 190, 'el pliegue marca la línea', { a: 'start' }) + tx(420, 210, 'trasera del pulgar', { a: 'start' }),
    { titulo: 'Marcar las líneas delantera y trasera' }),

  pvc_utaguchi: () => svg(640, 300,
    p('M200 108L214 70H230V270H200Z', { fill: PVC, w: 2.5 }) + p('M396 70H412V270H396Z', { fill: PVC, w: 2.5 }) +
    p('M200 108L226 70', { c: R, w: 4 }) +
    l(226, 70, 226, 190, { w: 1, c: A, extra: { 'stroke-dasharray': '5 4' } }) + p('M226 120A50 50 0 0 1 200 108', { c: A, w: 1.5 }) + tx(168, 140, '25–30°', { c: A, b: true }) +
    nota(300, 40, 229, 72, 'filo: línea tangente a la pared INTERIOR', { a: 'start' }) +
    cotaH(214, 412, 200, '≈ 23 mm') + tx(190, 260, 'delante', { a: 'end' }) + tx(424, 260, 'detrás', { a: 'start' }) +
    tx(424, 110, 'redondea aquí', { a: 'start' }) + tx(424, 130, 'para la barbilla', { a: 'start' }) + tx(306, 292, 'Corte lateral (pared exagerada)'),
    { titulo: 'Utaguchi del PVC visto de lado' }),

  pvc_manguito: () => svg(700, 220,
    ['Encolar medio manguito', 'Serrar a ras', 'Tallar a través de ambos'].map((t, i) => {
      const x = 30 + i * 235;
      return r(x + (i ? 30 : 0), 80, 170 - (i ? 30 : 0), 40, { fill: PVC }) + r(x + (i ? 30 : 0), 70, i ? 50 : 80, 60, { fill: '#8f969c', sw: 2.5 }) +
        [l(x + 30, 44, x + 30, 156, { c: R, w: 2.5 }), l(x + 30, 50, x + 30, 150, { c: R, w: 2.5 }), p(`M${x + 30} 98L${x + 58} 70`, { c: R, w: 4 })][i] +
        num(x + 8, 28, i + 1) + tx(x + 95, 190, t, { b: true });
    }).join(''),
    { titulo: 'Boquilla opcional engrosada con un manguito' }),

  madera_taco: () => svg(640, 280,
    p('M40 120L470 60L560 90L130 150Z', { fill: '#e0c08c', w: 2.5 }) + p('M40 120V180L130 210V150ZM130 210L560 150V90L130 150Z', { fill: MADERA, w: 2.5 }) +
    [0, 1, 2, 3].map((i) => p(`M${70 + i * 20} ${130 + i * 6}Q300 ${90 + i * 8} ${470 + i * 18} ${70 + i * 5}`, { w: 0.8 })).join('') +
    p('M40 150L130 180L560 120', { c: R, w: 3, extra: { 'stroke-dasharray': '9 6' } }) +
    nota(420, 215, 380, 145, 'aquí se parte en dos mitades', { a: 'start' }) +
    tx(300, 250, '600 × 50 × 50 mm · veta recta, sin nudos ni médula · bien seco') + nota(150, 40, 260, 100, 'la veta corre a lo largo'),
    { titulo: 'Taco de madera para el método de dos mitades' }),

  madera_plantilla: () => svg(660, 260,
    p('M40 60H620V180H40Z', { fill: '#e0c08c', w: 2.5 }) +
    p('M40 80C200 84 400 89 500 91S600 86 620 84V156C600 154 560 149 500 149S200 156 40 160Z', { fill: hueco, c: R, w: 2.5 }) +
    l(20, 120, 645, 120, { c: A, w: 1, extra: { 'stroke-dasharray': '12 4 2 4' } }) +
    [[40, '20'], [190, '18,5'], [340, '16'], [500, '14,5'], [620, '18']].map(([x, d]) => l(x, 60, x, 192, { w: 1, c: A }) + tx(x, 210, `Ø ${d}`, { c: A, b: true })).join('') +
    tx(330, 40, 'Marca eje y bordes del canal en cada mitad (anchura = diámetro)') + tx(330, 245, 'Conicidad orientativa. Si es tu primera vez: cilindro de 20 mm de punta a punta', { c: R }),
    { titulo: 'Trazado del canal en cada mitad' }),

  madera_gubia: () => svg(660, 300,
    p('M60 180H600V270H60Z', { fill: MADERA, w: 3 }) + p('M60 180H600L580 160H80Z', { fill: '#e0c08c', w: 2 }) +
    p('M130 171Q330 190 540 171L525 164Q330 176 145 164Z', { fill: '#8c6a41', w: 2 }) +
    `<g transform="rotate(28 400 140)">${r(386, 20, 28, 80, { fill: MADERA, rx: 12, sw: 3 })}${r(390, 100, 20, 8, { fill: ACERO })}${p('M392 108H408V170Q400 178 392 170Z', { fill: ACERO, w: 2.5 })}</g>` +
    p('M300 166q-24 -22 -6 -34q18 -4 8 12', { fill: '#e0c08c', w: 2 }) + flecha(320, 100, 250, 130) + tx(270, 92, 'pasadas finas', { c: R }) +
    r(20, 170, 40, 100, { fill: ACERO, sw: 2.5 }) + tx(40, 290, 'tope') + tx(430, 292, 'deja 0,5 mm de reserva para la lija'),
    { tinta: true, titulo: 'Vaciar el canal con una gubia' }),

  madera_comprobar: () => svg(660, 220,
    p('M60 90H110A50 50 0 0 0 210 90H260V180H60Z', { fill: MADERA, w: 3 }) +
    p('M110 90A50 50 0 0 0 210 90Z', { fill: '#cfd8e3', c: A, w: 2.5 }) + tx(160, 112, 'plantilla', { c: A }) + tx(160, 205, 'Plantilla semicircular de cartón duro', { b: true }) +
    c(470, 100, 70, { fill: MADERA, w: 3 }) + c(470, 100, 34, { fill: hueco, w: 3 }) + l(400, 100, 540, 100, { c: R, w: 3 }) +
    tx(470, 205, 'Las dos mitades juntas: círculo, sin escalón', { b: true }),
    { titulo: 'Comprobar el canal con plantilla' }),

  madera_encolar: () => svg(660, 270,
    r(90, 100, 480, 36, { fill: MADERA }) + r(90, 136, 480, 36, { fill: '#b98e57' }) + l(90, 136, 570, 136, { c: R, w: 3 }) +
    [140, 240, 340, 440, 540].map((x) => r(x - 22, 90, 44, 10, { fill: ACERO }) + r(x - 22, 172, 44, 10, { fill: ACERO }) + p(`M${x + 30} 60H${x}V90`, { w: 5 }) + p(`M${x + 30} 60V215H${x}V182`, { w: 5 }) + r(x - 14, 196, 28, 10, { fill: MADERA })).join('') +
    nota(60, 30, 100, 136, 'capa fina de cola D3', { a: 'start' }) + tx(330, 255, 'Muchos sargentos, presión pareja. Limpia el exceso de dentro enseguida. 7 días antes de soplar.'),
    { tinta: true, titulo: 'Encolar y prensar las dos mitades' }),

  madera_redondear: () => svg(700, 230,
    ['Cuadrado', 'Octógono', '16 caras', 'Redondo'].map((t, i) => {
      const x = 100 + i * 170;
      const pol = (n) => `M${Array.from({ length: n }, (_, k) => { const a = (2 * Math.PI * k) / n + Math.PI / n, rr = 55 / Math.cos(Math.PI / n); return `${x + rr * Math.cos(a)} ${100 + rr * Math.sin(a)}`; }).join('L')}Z`;
      return (i < 3 ? p(pol([4, 8, 16][i]), { fill: MADERA, w: 3 }) : c(x, 100, 55, { fill: MADERA, w: 3 })) + c(x, 100, 22, { fill: hueco, w: 2.5 }) + num(x - 62, 30, i + 1) + tx(x, 195, t, { b: true });
    }).join('') + tx(350, 222, 'Octógono: marca desde cada arista 0,293 × lado y cepilla hasta la raya'),
    { titulo: 'De taco cuadrado a tubo redondo' }),

  madera_barrena: () => svg(700, 270,
    r(170, 110, 500, 80, { fill: MADERA, sw: 3 }) + r(130, 100, 40, 100, { fill: '#8c6a41', sw: 3 }) +
    l(60, 150, 430, 150, { w: 9 }) + p('M430 150q8 -12 16 0t16 0t16 0', { w: 5 }) + l(480, 150, 660, 150, { c: A, w: 1.5, extra: { 'stroke-dasharray': '8 5' } }) +
    p('M60 150H40V110H15V80', { w: 8 }) + e(15, 70, 14, 7, { fill: MADERA }) +
    nota(150, 55, 150, 108, 'bloque guía taladrado a escuadra', { a: 'start' }) + nota(480, 230, 470, 160, 'saca la viruta cada 1–2 cm', { a: 'start' }) +
    l(660, 150, 170, 168, { c: R, w: 1.5, extra: { 'stroke-dasharray': '3 4' } }) + tx(640, 215, '1° torcido = 9,5 mm al final', { c: R, a: 'end' }) +
    tx(350, 258, 'Taco horizontal en el banco; comprueba la alineación desde arriba y de lado') + sello(668, 40, '難'),
    { tinta: true, titulo: 'Taladrar el taco entero con barrena larga: el método difícil' }),
};
