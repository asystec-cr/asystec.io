import { test } from 'node:test';import assert from 'node:assert/strict';import { readFileSync } from 'node:fs';
import { supportProducts, supportWhatsAppHref } from '../src/shared/data/support-directory.mjs';
const route=readFileSync(new URL('../app/(pages)/contact/page.tsx',import.meta.url),'utf8');
const component=readFileSync(new URL('../src/components/widgets/SupportDirectory.tsx',import.meta.url),'utf8');
test('support discovery before commercial flow, stable anchors and demo preserved',()=>{
 assert.ok(route.indexOf('<ContactIntents />') < route.indexOf('Demo y diagnóstico comercial'));
 assert.equal((route.match(/<SupportDirectory \/>/g)||[]).length,1);
 assert.match(component,/href="#soporte"/);assert.match(component,/id="soporte"/);assert.match(component,/href="#coordinar-demo"/);
 assert.match(route,/<DemoContactForm key=\{productKey\} productKey=\{productKey\} leadReference=\{leadReference\}/);
});
test('unique support paths and only verified recovery destinations',()=>{
 assert.equal(new Set(supportProducts.map(p=>p.key)).size,5);
 const urls=supportProducts.flatMap(x=>x.links.map(l=>l.href));assert.equal(new Set(urls).size,urls.length);
 assert.deepEqual(urls.filter(u=>u.includes('forgot-password')).sort(),['https://app.asystec.io/forgot-password','https://cobros.asystec.io/forgot-password']);
 assert.doesNotMatch(urls.join(' '),/docs\.cobrosapp\.com/);
});
test('support message does not request commercial or private data, no submission or asserted status',()=>{
 for(const key of [undefined,'otro','factura-pro','cobros-pro','asystec-pos','jrestaurante','otros']){
  const href=new URL(supportWhatsAppHref(key));assert.equal(href.origin,'https://wa.me');assert.equal(href.pathname,'/50689754741');assert.match(href.searchParams.get('text'),/soporte técnico/);assert.doesNotMatch(href.searchParams.get('text'),/demo|contraseña|token|pago/i);
 }
 assert.match(component,/No implica atención humana 24\/7/);assert.match(component,/No se muestra un indicador en vivo/);
 assert.doesNotMatch(component,/<(?:form|iframe|script)\b/);
});
