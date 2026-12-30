'use client';

import Link from 'next/link';
import { useState } from 'react';
import { advanceDemo, demoSteps, sampleOrder, splitAccounts, stationOrders, total } from '~/shared/marketing/restaurante-flow-demo.mjs';
import { productDemoHref } from '~/shared/marketing/demo-contact.mjs';

const money = (amount: number) => '₡' + new Intl.NumberFormat('en-US').format(amount).replace(/,/g, '.');
const actions = ['Enviar comanda simulada', 'Marcar preparación lista', 'Dividir cuenta de ejemplo'];

export default function RestauranteFlowDemo() {
  const [step, setStep] = useState(0);
  return (
    <section id="demo-mesa-cocina-caja" aria-labelledby="restaurante-demo-title" className="scroll-mt-28 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
      <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">Restaurante Pro · simulación guiada · datos ficticios</p>
      <h2 id="restaurante-demo-title" className="mt-2 text-2xl font-bold sm:text-3xl">De la mesa a cocina y caja</h2>
      <p className="mt-3 max-w-3xl text-neutral-700 dark:text-slate-200">
        Recorré una mesa de ejemplo, dos estaciones y una cuenta dividida por consumo. Esto es una ilustración web,
        no la pantalla real ni una prueba de una instalación. No se crean pedidos, impresiones, cobros ni comprobantes fiscales.
        Los importes son inventados, no precios comerciales.
      </p>
      <ol aria-label="Etapas de la simulación" className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {['1. Mesa', '2. Comanda', '3. Cocina lista', '4. Cuenta dividida'].map((label, index) => (
          <li key={label} aria-current={index === step ? 'step' : undefined}
            className={index === step ? 'rounded-lg bg-blue-800 p-3 text-sm font-semibold text-white' : 'rounded-lg border border-slate-200 bg-white p-3 text-sm dark:border-slate-700 dark:bg-slate-900'}>
            {label}
          </li>
        ))}
      </ol>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <h3 className="font-semibold">Mesa DEMO-04 · pedido de ejemplo</h3>
          <ul className="mt-3 divide-y divide-slate-200 text-sm dark:divide-slate-700">
            {sampleOrder.map((line) => (
              <li key={line.id} className="flex justify-between gap-3 py-2">
                <span>{line.name} · persona {line.person}</span><span>{money(line.amount)}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-semibold">Total de la mesa: {money(total)}</p>
        </div>
        <div id="restaurante-demo-result" aria-live="polite" aria-atomic="true" className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-blue-800 dark:text-blue-200">Paso {step + 1} de 4</p>
          <h3 className="mt-2 text-lg font-bold">{demoSteps[step].title}</h3>
          <p className="mt-2 text-sm leading-6">{demoSteps[step].detail}</p>
          {step >= 1 && step <= 2 && (
            <ul className="mt-3 grid gap-3">
              {stationOrders.map(({ station, lines }) => (
                <li key={station} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                  <p className="font-semibold">{station} · {step === 1 ? 'Comanda de ejemplo' : 'Lista en simulación'}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                    {lines.map((line) => <li key={line.id}>{line.name}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          )}
          {step === 3 && (
            <div className="mt-3 space-y-3">
              {splitAccounts.map((account) => (
                <div key={account.person} className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                  <p className="font-semibold">Persona {account.person} · {money(account.total)}</p>
                  <p className="mt-1 text-sm">{account.lines.map((line) => line.name).join(' + ')}</p>
                </div>
              ))}
              <p className="font-semibold">Suma: {money(total)} · pendiente de cobro en el ejemplo</p>
            </div>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {step < demoSteps.length - 1 && (
          <button type="button" onClick={() => setStep(advanceDemo)} className="rounded-lg bg-blue-800 px-4 py-3 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600">
            {actions[step]}
          </button>
        )}
        <button type="button" onClick={() => setStep(0)} className="rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold dark:border-slate-600">Reiniciar ejemplo</button>
      </div>
      <p className="mt-5 text-sm leading-7 text-neutral-700 dark:text-slate-200">
        Antes de operar, verificá la versión instalada, el equipo principal Windows, la red local entre meseros,
        cocina y caja, estaciones, roles, impresión y dispositivos compatibles. La emisión fiscal y servicios
        externos tienen requisitos propios. Confirmá el método de división que necesita tu negocio.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link href={productDemoHref('restaurante-pro')} data-analytics-event="cta_demo" data-analytics-label="Restaurante Pro recorrido mesa cocina caja" data-analytics-location="demo_restaurante" className="inline-flex rounded-lg bg-neutral-950 px-4 py-3 text-sm font-semibold text-white dark:bg-white dark:text-neutral-950">
          Coordinar demo de Restaurante Pro
        </Link>
        <Link href="/industrias/restaurantes" className="inline-flex rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold dark:border-slate-600">Ver opciones para restaurantes</Link>
      </div>
    </section>
  );
}
