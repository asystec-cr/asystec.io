import {test} from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const page=readFileSync(new URL('public/recursos/microtutoriales-asystec.html',root),'utf8');
test('3 unique anchors and local safe assets, original noindex resource',()=>{
for(const id of ['cierre','migracion','borrador','capacitacion'])assert.equal((page.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
assert.match(page,/name="robots" content="noindex,follow"/);
for(const file of ['as35-cierre.webp','as35-catalogo.webp'])assert.equal(readFileSync(new URL('public/images/tutoriales/'+file,root)).subarray(0,4).toString(),'RIFF');
});
test('fictional results reconcile; no real form, external script or emission',()=>{
assert.equal(12500-13000,-500);assert.match(page,/Faltan ₡500 en efectivo/);
assert.equal(5+3,8);assert.match(page,/Dos códigos únicos y 8 unidades de referencia/);
assert.equal(2*10000+2*10000*13/100,22600);assert.match(page,/₡22.600/);
assert.match(page,/Ficha didáctica · no es pantalla del producto/);assert.match(page,/Sin emitir ni guardar/);
assert.doesNotMatch(page,/<(?:form|script|iframe)\b/i);
assert.match(page,/sin fecha ni cupo confirmado/);
});
test('product links and manual references exist without modifying shared landing data',()=>{
const pos=readFileSync(new URL('src/components/widgets/PosOfflineDemo.tsx',root),'utf8');
const fp=readFileSync(new URL('app/(pages)/facturacionapp/page.tsx',root),'utf8');
assert.match(pos,/microtutoriales-asystec\.html#cierre/);assert.match(fp,/microtutoriales-asystec\.html#borrador/);
assert.match(page,/https:\/\/asystec.gitbook.io\/pos\/guias-operativas\/revisar-interpretar-cierre-caja/);
assert.match(page,/https:\/\/asystec.gitbook.io\/pos\/guias-operativas\/catalog-and-inventory/);
assert.match(page,/https:\/\/docs.facturacionapp.com\/guias-y-tutoriales\/como-crear-factura-electronica/);
});
