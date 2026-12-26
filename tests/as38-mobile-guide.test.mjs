import { readFileSync } from 'node:fs';import { test } from 'node:test';import assert from 'node:assert/strict';
const html=readFileSync(new URL('../public/recursos/uso-por-dispositivo.html',import.meta.url),'utf8');
test('three product routes distinguish web, desktop and mobile',()=>{
 for(const text of ['Plataforma web','Android a confirmar','Escritorio para Windows','No damos por comprobada la emisión electrónica completa','No asumimos disponibilidad de descarga en Costa Rica','no es una caja móvil verificada'])assert.ok(html.includes(text),text);
});
test('official safe resources, no download or unverified store links',()=>{
 const urls=[...html.matchAll(/href="([^"]+)"/g)].map(m=>m[1]);assert.deepEqual(urls,['/','https://app.asystec.io/login','/facturacionapp','https://cobros.asystec.io/login','/cobrosapp','/asystec-pos','https://asystec.gitbook.io/pos','/contact#soporte','/contact#coordinar-demo']);
 assert.doesNotMatch(html,/<(?:form|script|iframe)\b|play\.google\.com|apps\.apple\.com|\.apk|\.exe/i);assert.match(html,/name="robots" content="noindex,follow"/);
});
test('responsive, keyboard accessible and no requests for secrets',()=>{
 assert.match(html,/name="viewport"/);assert.match(html,/a:focus-visible/);assert.match(html,/min-height:44px/);assert.match(html,/No compartás contraseña/);
});
