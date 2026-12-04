// Láminas acotadas y plantillas a escala 1:1 (unidades en milímetros).
import { BAMBU as MB, PVC as MP, desdeArriba } from '../datos/medidas.js';
import { T, R, A, BAMBU, PVC, p, l, r, c, tx, cotaH, svg } from './lienzo.js';

const fmt = (n) => String(n).replace('.', ',');

// vista acotada de la flauta: boca a la izquierda
function acotada(m, color, titulo) {
  const X = (d) => 40 + d * 1.2;
  const arriba = desdeArriba(m);
  const ancho = X(m.largo) + 40;
  let s = r(40, 55, m.largo * 1.2, 40, { fill: color, sw: 2.5, rx: 3 }) + p('M40 55L52 55L40 66', { fill: '#fffdf6', c: R, w: 2.5 }) +
    tx(40, 28, 'boca', { a: 'start', b: true }) + tx(X(m.largo), 28, 'pie', { a: 'end', b: true });
  arriba.forEach((d, i) => {
    const pulgar = i === 4;
    s += c(X(d), 75, (m.diametros[i] * 1.2) / 1.7, { fill: pulgar ? 'none' : T, color: pulgar ? R : T }) + tx(X(d), 45, pulgar ? '5 (detrás)' : `${i + 1}`, { c: pulgar ? R : T, b: true });
    s += cotaH(40, X(d), 125 + (4 - i) * 28, `${fmt(d)}`, { desde: 98 });
  });
  s += cotaH(40, X(m.largo), 275, `${m.largo} mm en total`, { desde: 98 }) + tx(ancho / 2, 300, `Medidas desde la boca al centro de cada agujero · Ø ${[...new Set(m.diametros)].sort().map(fmt).join(' / ')} mm`, { c: A });
  return svg(ancho, 310, s, { titulo });
}

// tira 1:1 partida en tramos para imprimir en A4
function tira(m, titulo) {
  const tramo = 190, ancho = 200;
  const arriba = desdeArriba(m);
  const n = Math.ceil(m.largo / tramo);
  let s = '';
  for (let k = 0; k < n; k++) {
    const y = 14 + k * 34, desde = k * tramo, hasta = Math.min(m.largo, desde + tramo);
    s += r(5, y, hasta - desde, 18, { sw: 0.4 }) + l(5, y + 9, 5 + hasta - desde, y + 9, { w: 0.25, c: R }) +
      tx(5, y - 2, `Tramo ${k + 1}: de ${desde} a ${hasta} mm${k ? ' (pega a continuación del anterior)' : ' · empieza en la BOCA'}`, { s: 3.6, a: 'start' });
    for (let mm = Math.ceil(desde / 10) * 10; mm <= hasta; mm += 10) s += l(5 + mm - desde, y, 5 + mm - desde, y + 2.5, { w: 0.25 }) + tx(5 + mm - desde, y + 6, mm, { s: 2.6 });
    arriba.forEach((d, i) => {
      if (d < desde || d >= hasta) return;
      const x = 5 + d - desde;
      s += c(x, y + 9, m.diametros[i] / 2, { w: 0.35, color: i === 4 ? R : T }) + l(x - 7, y + 9, x + 7, y + 9, { w: 0.2 }) + l(x, y + 2, x, y + 16, { w: 0.2 }) +
        tx(x, y + 23, i === 4 ? `5 pulgar (DETRÁS) ${fmt(d)}` : `${i + 1} · ${fmt(d)}`, { s: 3.4, c: i === 4 ? R : T });
    });
    if (hasta === m.largo) s += l(5 + hasta - desde, y - 3, 5 + hasta - desde, y + 21, { w: 0.8, c: R }) + tx(5 + hasta - desde, y + 23, 'PIE', { s: 3.4, c: R });
  }
  const yb = 14 + n * 34 + 6;
  s += l(5, yb, 105, yb, { w: 0.5 }) + l(5, yb - 3, 5, yb + 3, { w: 0.5 }) + l(105, yb - 3, 105, yb + 3, { w: 0.5 }) + tx(55, yb + 6, 'Comprueba: esta raya debe medir 100 mm exactos', { s: 3.6, c: R });
  return svg(ancho, yb + 10, s, { titulo }).replace(`width="${ancho}"`, `width="${ancho}mm" class="escala-real"`);
}

// tira de perímetro para localizar la línea del pulgar
function perimetro() {
  let s = '';
  [25, 30, 32, 34, 36].forEach((d, i) => {
    const largo = Math.PI * d, y = 8 + i * 16;
    s += r(5, y, largo, 9, { sw: 0.35 }) + l(5 + largo / 2, y - 2, 5 + largo / 2, y + 11, { w: 0.4, c: R }) + tx(10 + largo, y + 6.5, `Ø ${d} mm`, { s: 4, a: 'start' });
  });
  return svg(150, 92, s, { titulo: 'Tiras de perímetro' }).replace('width="150"', 'width="150mm" class="escala-real"');
}

// semicírculos de comprobación del interior de madera
function calibres() {
  return svg(180, 40, [20, 18.5, 17.5, 16, 14.5, 18].map((d, i) => {
    const x = 18 + i * 29;
    return p(`M${x - d / 2} 8A${d / 2} ${d / 2} 0 0 0 ${x + d / 2} 8H${x + 13}V3H${x - 13}V8Z`, { w: 0.4 }) + tx(x, 28, `Ø ${fmt(d)}`, { s: 4 });
  }).join(''), { titulo: 'Plantillas semicirculares' }).replace('width="180"', 'width="180mm" class="escala-real"');
}

export const PLANTILLAS = {
  plano_bambu: () => acotada(MB, BAMBU, 'Plano acotado del shakuhachi de bambú'),
  plano_pvc: () => acotada(MP, PVC, 'Plano acotado del shakuhachi de PVC'),
  tira_bambu: () => tira(MB, 'Tira 1:1 para bambú o madera cónica'),
  tira_pvc: () => tira(MP, 'Tira 1:1 para PVC'),
  perimetro,
  calibres,
};
