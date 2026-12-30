import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const text = readFileSync(new URL('../src/shared/data/industries/retail.data.ts', import.meta.url), 'utf8');
test('retail keeps canonical path and related return guide', () => {
  assert.match(text, /path: '\/industrias\/retail'/);
  assert.match(text, /href: '\/blog\/como-probar-devolucion-parcial-pos'/);
  assert.match(text, /href: '\/asystec-pos'/);
  assert.match(text, /label: 'Coordinar demo', href: '\/contact'/);
});
test('two scenarios are hypothetical and quantities reconcile', () => {
  assert.match(text, /Estos ejemplos son ficticios/);
  assert.match(text, /3 y 1 unidades/);
  assert.match(text, /2 de esa referencia y 1 de la otra/);
  assert.equal(3 - 1, 2);
  assert.match(text, /20 unidades terminadas.*venta de 14.*separá 2.*4 unidades restantes/);
  assert.equal(20 - 14 - 2, 4);
});
test('no specialized capability is promised or new niche route linked', () => {
  assert.match(text, /Si necesitás búsqueda por VIN, equivalencias o compatibilidad automática, pedí confirmación aparte/);
  assert.match(text, /si la configuración lo permite/);
  assert.match(text, /Si necesitás recetas, costeo por lote, producción o merma de insumos, evaluá el flujo especializado antes de contratar/);
  assert.match(text, /No des por hecho que incluye compatibilidad vehicular, recetas, producción, trazabilidad por lote o control de vencimientos/);
  assert.doesNotMatch(text, /href: '\/industrias\/(autopartes|panaderias)'/);
});
