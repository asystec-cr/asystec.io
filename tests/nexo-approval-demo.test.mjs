import test from 'node:test';
import assert from 'node:assert/strict';
import { buildDemoReport, demoInvoices, demoPayments, demoReducer, initialDemoState } from '../src/shared/marketing/nexo-approval-demo.mjs';

test('reconciles fictional invoices with confirmed payments at the cutoff', () => {
 const r = buildDemoReport();
 assert.deepEqual(r.rows.map(x => [x.id,x.applied,x.pending,x.status]), [
  ['DEMO-101',18000,30000,'Vencida'], ['DEMO-102',0,32000,'Vencida'],
  ['DEMO-103',25000,0,'Pagada'], ['DEMO-104',0,20000,'Por vencer'],
 ]);
 assert.equal(r.overdueTotal,62000);
 assert.equal(r.futureTotal,20000);
 assert.equal(r.paidCount,1);
 assert.deepEqual(r.draft,{invoice:'DEMO-101',client:'Cliente A',amount:30000});
});

test('later or unrelated payments do not change the cutoff balances', () => {
 const r = buildDemoReport(demoInvoices,[...demoPayments,{invoiceId:'DEMO-102',amount:32000,date:'2027-01-16'},{invoiceId:'DEMO-999',amount:999999,date:'2027-01-01'}]);
 assert.equal(r.overdueTotal,62000);
 assert.equal(r.rows[1].applied,0);
});

test('approval cannot precede the review, and is only local state', () => {
 assert.deepEqual(demoReducer(initialDemoState,'approve'),initialDemoState);
 let s = initialDemoState;
 for(let i=0;i<3;i++) s=demoReducer(s,'next');
 assert.deepEqual(s,{step:3,decision:'pending'});
 assert.deepEqual(demoReducer(s,'next'),s);
 const approved=demoReducer(s,'approve');
 assert.deepEqual(approved,{step:3,decision:'approved'});
 assert.deepEqual(demoReducer(approved,'reject'),approved);
 assert.deepEqual(demoReducer(approved,'back'),{step:2,decision:'pending'});
 assert.deepEqual(demoReducer(s,'reject'),{step:3,decision:'rejected'});
 assert.deepEqual(demoReducer(approved,'reset'),initialDemoState);
 assert.equal(buildDemoReport().overdueTotal,62000);
});
