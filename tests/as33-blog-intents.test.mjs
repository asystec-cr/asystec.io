import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const specs = [
  { slug: 'como-cuadrar-caja-minisuper', date: '2026-11-23', product: 'asystec-pos', expected: ['/industrias/minisuper', '/soluciones/control-de-caja', '/asystec-pos'], proof: ['₡13.000', '₡12.500', '₡500'] },
  { slug: 'como-probar-devolucion-parcial-pos', date: '2026-11-25', product: 'asystec-pos', expected: ['/blog/como-cuadrar-caja-minisuper', '/soluciones/inventario', '/industrias/retail', '/asystec-pos'], proof: ['₡8.000', '₡4.000', '₡12.000'] },
  { slug: 'facturacion-electronica-varias-empresas', date: '2026-11-24', product: 'factura-pro', expected: ['/guias/como-cambiar-sistema-facturacion-electronica', '/facturacionapp'], proof: ['Empresa A', 'Empresa B', '₡30.000'] }
];
const titles = new Set();
for (const spec of specs) {
  test(spec.slug + ': original URL, separate intent, FAQ, example and product/demo links', () => {
    const doc = readFileSync(new URL('../src/content/blog/' + spec.slug + '.md', import.meta.url), 'utf8');
    const frontmatter = doc.match(/^---\n([\s\S]*?)\n---\n/);
    assert.ok(frontmatter);
    const title = frontmatter[1].match(/^title:\s*(.+)$/m);
    assert.ok(title);
    assert.ok(!titles.has(title[1]));
    titles.add(title[1]);
    assert.match(frontmatter[1], new RegExp('^publishDate:\\s*["\\\']' + spec.date + '["\\\']$', 'm'));
    const faq = doc.split(/\n## Preguntas frecuentes[^\n]*\n/);
    assert.equal(faq.length, 2);
    assert.equal((faq[1].match(/^### /gm) || []).length, 3);
    for (const proof of spec.proof) assert.ok(doc.includes(proof), proof);
    const localLinks = [...doc.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]);
    const cta = '/contact?producto=' + spec.product + '#coordinar-demo';
    assert.equal(localLinks.filter((link) => link === cta).length, 1);
    for (const link of spec.expected) assert.ok(localLinks.includes(link), link);
    assert.ok(!localLinks.includes('/blog/' + spec.slug));
    assert.ok(!localLinks.includes('/industrias/despachos-contables'), 'not published yet');
    assert.ok(!localLinks.includes('/soluciones/control-caja'), 'not canonical');
  });
}
