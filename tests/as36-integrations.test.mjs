import { test } from 'node:test';import assert from 'node:assert/strict';import { readFileSync } from 'node:fs';
import { integrationCatalog as items } from '../src/shared/data/integrations-catalog.mjs';
test('unique integration cards with explicit status, data, requirements, owner and official references',()=>{
 assert.equal(items.length,13);assert.equal(new Set(items.map(i=>i.key)).size,13);
 assert.deepEqual([...new Set(items.map(i=>i.status))].sort(),['condicional','custom','nativa','unverified']);
 for(const i of items){for(const f of ['label','title','products','connect','data','requirements','owner'])assert.ok(i[f]?.trim());assert.ok(i.link?.label&&/^https:\/\/|^\//.test(i.link.url));if(i.reference)assert.ok(/^https:\/\//.test(i.reference.url));}
});
test('guardrails avoid false claims of production enablement or autonomous payment',()=>{
 const get=(key)=>items.find(i=>i.key===key);
 assert.equal(get('meta').status,'condicional');assert.match(get('meta').requirements,/lead sintético/);
 assert.match(get('whatsapp').requirements,/consentimiento/);
 assert.match(get('mcp').data,/Solo lectura/);
 assert.match(get('tilopay').data,/no confirma una factura abonada/);
 assert.equal(get('voice').status,'condicional');
 assert.equal(get('banco').status,'unverified');assert.match(get('banco').data,/no confirma el abono bancario/);
 assert.match(get('catalogo').data,/No sincroniza automáticamente/);
 assert.equal(get('rest').status,'custom');
});
test('only integration route adds a details-based catalog, no provider logos or forms',()=>{
 const route=readFileSync(new URL('../app/(pages)/soluciones/[slug]/page.tsx',import.meta.url),'utf8');
 assert.match(route,/params\.slug === 'integraciones' && <IntegrationCatalog\s*\/>/);
 const view=readFileSync(new URL('../src/components/seo/IntegrationCatalog.tsx',import.meta.url),'utf8');
 assert.match(view,/<details /);assert.match(view,/<summary /);
 assert.doesNotMatch(view,/<(?:img|Image|form|script|iframe)\b/);
});
