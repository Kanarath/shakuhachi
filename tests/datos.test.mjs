import test from 'node:test';
import assert from 'node:assert/strict';
import { NOTAS_SHAKU, porId } from '../js/datos/notas.js';
import { PIEZAS } from '../js/datos/piezas.js';

test('cada nota tiene 5 agujeros válidos y un id único', () => {
  assert.equal(new Set(NOTAS_SHAKU.map((n) => n.id)).size, NOTAS_SHAKU.length);
  for (const n of NOTAS_SHAKU) {
    for (const a of [n.agujeros, n.agujerosT ?? n.agujeros]) {
      assert.equal(a.length, 5, n.id);
      assert.ok(a.every((v) => [0, 0.5, 1].includes(v)), n.id);
    }
  }
});

for (const p of PIEZAS) {
  test(`${p.titulo}: notas conocidas y compases completos`, () => {
    for (const [id] of p.notas) if (id) assert.ok(porId(id), `nota sin digitación: ${id}`);
    p.compases.forEach((c, i) => assert.equal(c.reduce((s, [, d]) => s + d, 0), p.compas, `compás ${i + 1}`));
  });
}
