'use client';

import Link from 'next/link';
import { useState } from 'react';
import { demoInvoices, demoPayment, simulatePayment } from '~/shared/marketing/cobros-abono-demo.mjs';
import { productDemoHref } from '~/shared/marketing/demo-contact.mjs';

const money = (amount: number) => `₡${new Intl.NumberFormat('en-US').format(amount).replace(/,/g, '.')}`;

export default function CobrosAbonoDemo() {
  const [selectedId, setSelectedId] = useState('');
  const [appliedId, setAppliedId] = useState('');
  const selected = demoInvoices.find((invoice) => invoice.id === selectedId);
  const rows = appliedId
    ? simulatePayment(appliedId)
    : demoInvoices.map((invoice) => ({ ...invoice, applied: 0, remaining: invoice.balance }));
  const pending = rows.reduce((total, row) => total + row.remaining, 0);

  return (
    <section
      id="demo-abono"
      aria-labelledby="demo-abono-title"
      className="scroll-mt-28 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 dark:border-slate-700 dark:bg-slate-800 sm:p-8"
    >
      <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">Simulación guiada · datos ficticios</p>
      <h2 id="demo-abono-title" className="mt-2 text-2xl font-bold sm:text-3xl">
        ¿Cómo cambia el saldo después de un abono?
      </h2>
      <p className="mt-2 max-w-3xl text-neutral-700 dark:text-slate-200">
        Elegí la factura correspondiente a un abono de {money(demoPayment)} y revisá cómo cambia el saldo.
        Esta es una simulación didáctica, no una pantalla real: no registra pagos, no envía comprobantes,
        correos ni WhatsApp, y no identifica automáticamente a quién corresponde un depósito.
      </p>

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <fieldset className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <legend className="px-1 font-semibold">1. Elegí la factura correcta</legend>
          <div className="space-y-3">
            {demoInvoices.map((invoice) => (
              <label key={invoice.id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-300 p-3 dark:border-slate-600">
                <input
                  type="radio"
                  name="demo-invoice"
                  value={invoice.id}
                  checked={selectedId === invoice.id}
                  disabled={!!appliedId}
                  onChange={() => setSelectedId(invoice.id)}
                  className="mt-1"
                />
                <span>
                  <span className="block font-semibold">{invoice.customer} · {invoice.id}</span>
                  <span className="block text-sm">Saldo inicial {money(invoice.balance)}</span>
                </span>
              </label>
            ))}
          </div>
          <p className="mt-3 text-sm">El abono ficticio es de {money(demoPayment)}.</p>
        </fieldset>
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h3 className="font-semibold">2. Confirmá la cuenta de ejemplo</h3>
          <p className="mt-3 text-sm" aria-live="polite">
            {selected
              ? `${selected.customer} · ${selected.id}. Saldo previsto: ${money(selected.balance - demoPayment)}.`
              : 'Seleccioná una factura para ver cuánto quedaría pendiente.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!selected || !!appliedId}
              onClick={() => { if (selected && !appliedId) setAppliedId(selected.id); }}
              className="rounded-lg bg-blue-800 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Aplicar abono simulado
            </button>
            <button
              type="button"
              onClick={() => { setSelectedId(''); setAppliedId(''); }}
              className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold dark:border-slate-600"
            >
              Reiniciar ejemplo
            </button>
          </div>
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
        <h3 className="font-semibold">3. Comprobá los saldos</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {rows.map((row) => (
            <li key={row.id} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
              <p className="font-semibold">{row.customer} · {row.id}</p>
              <dl className="mt-2 space-y-1 text-sm">
                <div className="flex justify-between gap-2"><dt>Saldo anterior</dt><dd>{money(row.balance)}</dd></div>
                <div className="flex justify-between gap-2"><dt>Abono aplicado</dt><dd>{money(row.applied)}</dd></div>
                <div className="flex justify-between gap-2 font-semibold"><dt>Saldo pendiente</dt><dd>{money(row.remaining)}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-semibold">Total pendiente: {money(pending)}</p>
        {appliedId && <p className="mt-2 text-sm">Solo cambió {appliedId}. Verificá el historial y el saldo antes de registrar un abono real; no lo registrés dos veces.</p>}
      </div>
      <Link
        href={productDemoHref('cobros-pro')}
        className="mt-5 inline-flex rounded-lg bg-neutral-950 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-neutral-950"
        data-analytics-event="cta_demo"
        data-analytics-label="Cobros Pro demo de abono"
        data-analytics-location="demo_abono"
        data-analytics-type="primary"
      >
        Coordiná una demo de Cobros Pro
      </Link>
    </section>
  );
}
