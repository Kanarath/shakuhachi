import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const raiz = new URL('../', import.meta.url);
const leer = (r) => readFileSync(new URL(r, raiz), 'utf8');
const { DIBUJOS, iconoHerramienta } = await import('../js/dibujos.js');
const { HERRAMIENTAS } = await import('../js/datos/herramientas.js');
const { PIEZAS } = await import('../js/datos/piezas.js');
const { desdeArriba, PVC } = await import('../js/datos/medidas.js');
const paginas = [...leer('sw.js').match(/const PAGINAS = \[([^\]]+)\]/)[1].matchAll(/'(\w+)'/g)].map((m) => m[1]);

test('todos los dibujos se generan sin valores rotos', () => {
  for (const [nombre, hacer] of Object.entries(DIBUJOS)) {
    const svg = hacer();
    assert.ok(svg.startsWith('<svg'), nombre);
    assert.ok(!/NaN|undefined|Infinity/.test(svg), nombre);
  }
  for (const h of HERRAMIENTAS) assert.ok(!/NaN|undefined/.test(iconoHerramienta(h.dibujo)), h.nombre);
});

test('las páginas solo piden dibujos, piezas y enlaces que existen', () => {
  for (const pagina of paginas) {
    const html = leer(`contenido/${pagina}.html`);
    for (const [, d] of html.matchAll(/data-dib="(\w+)"/g)) assert.ok(DIBUJOS[d], `${pagina}: dibujo ${d}`);
    for (const [, p] of html.matchAll(/data-pieza="(\w+)"/g)) assert.ok(PIEZAS.some((x) => x.id === p), `${pagina}: pieza ${p}`);
    for (const [, destino, ancla] of html.matchAll(/href="#\/(\w+)(?:\/(\w+))?"/g)) {
      assert.ok(paginas.includes(destino), `${pagina}: enlace a ${destino}`);
      if (ancla) assert.ok(leer(`contenido/${destino}.html`).includes(`id="${ancla}"`), `${pagina}: ancla ${destino}/${ancla}`);
    }
    for (const [, src] of html.matchAll(/src="([^"h][^"]*)"/g)) assert.ok(existsSync(new URL(src, raiz)), `${pagina}: ${src}`);
  }
});

test('todo lo que guarda el modo sin conexión existe', () => {
  const sw = leer('sw.js');
  for (const [, j] of sw.match(/const JS = \[([^\]]+)\]/)[1].matchAll(/'([\w/]+)'/g)) assert.ok(existsSync(new URL(`js/${j}.js`, raiz)), j);
});

test('las medidas del PVC desde la boca son las publicadas', () => {
  assert.deepEqual(desdeArriba(PVC), [424.5, 372.4, 325.9, 263.8, 230.8]);
});

test('los contadores de pasos de «Construir» coinciden', () => {
  for (const [, pagina, total] of leer('contenido/construir.html').matchAll(/data-progreso="(\w+):(\d+)"/g)) {
    assert.equal((leer(`contenido/${pagina}.html`).match(/class="paso"/g) ?? []).length, Number(total), pagina);
  }
});
