'use client';

import { useReducer } from 'react';
import { buildDemoReport, demoAsOf, demoInvoices, demoPayments, demoReducer, demoSteps, initialDemoState } from '~/shared/marketing/nexo-approval-demo.mjs';
import shared from './Nexo.module.css';
import styles from './NexoApprovalDemo.module.css';

const crc = (amount: number) => '₡' + new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }).format(amount);
const date = (iso: string) => iso.split('-').reverse().join('/');
const report = buildDemoReport();
const contactHref = 'https://wa.me/50689754741?text=' + encodeURIComponent('Hola Asystec, quiero evaluar una demo de Nexo para resumir cuentas por cobrar y preparar recordatorios con revisión humana.');

export default function NexoApprovalDemo() {
  const [state, dispatch] = useReducer(demoReducer, initialDemoState);
  const { step, decision } = state;

  return (
    <section id="demo-aprobacion-nexo" className={styles.section} aria-labelledby="nexo-demo-title">
      <div className={shared.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>Caso ilustrativo interactivo</p>
          <h2 id="nexo-demo-title">De una petición a un resultado listo para aprobar.</h2>
          <p>Explore cómo podría preparar un reporte de cobros y un recordatorio. Los datos y las fuentes son ficticios. Esta demostración funciona en el navegador; no conecta sistemas ni envía mensajes.</p>
        </header>

        <div className={styles.demo}>
          <ol className={styles.steps} aria-label="Etapas del ejemplo">
            {demoSteps.map((label: string, index: number) => (
              <li key={label} aria-current={step === index ? 'step' : undefined} className={step === index ? styles.activeStep : index < step ? styles.doneStep : styles.waitingStep}>
                <span>{String(index + 1).padStart(2, '0')}</span><span>{label}</span>
              </li>
            ))}
          </ol>
          <div className={styles.work}>
            <p className={styles.stepStatus} role="status" aria-live="polite">Paso {step + 1} de 4: {demoSteps[step]}. {step === 3 && decision === 'approved' ? 'Visto bueno simulado.' : step === 3 && decision === 'rejected' ? 'Acción rechazada.' : 'Sin acciones externas.'}</p>
            <div className={styles.panel}>
              {step === 0 && (
                <>
                  <h3>Su petición</h3>
                  <blockquote>“Revise las facturas vencidas, descuente los abonos confirmados y prepare un recordatorio para revisar antes de contactar a alguien.”</blockquote>
                  <p>Alcance del ejemplo: fecha de corte {date(demoAsOf)}. Consultar datos y preparar un borrador sí; enviar mensajes, registrar pagos o cambiar facturas no.</p>
                </>
              )}
              {step === 1 && (
                <>
                  <h3>Fuentes autorizadas del ejemplo</h3>
                  <p>Dos muestras de lectura, simuladas y sin datos de contacto reales. En un proyecto se acuerdan las fuentes, los permisos y la vigencia de la información.</p>
                  <div className={styles.sources}>
                    <div className={styles.source}>
                      <h4>Catálogo de facturas (ficticio)</h4>
                      <ul>{demoInvoices.map(row => <li key={row.id}><strong>{row.id} · {row.client}</strong><span>{crc(row.amount)} · vence {date(row.due)}</span></li>)}</ul>
                    </div>
                    <div className={styles.source}>
                      <h4>Abonos confirmados (ficticios)</h4>
                      <ul>{demoPayments.map(row => <li key={row.id}><strong>{row.id} → {row.invoiceId}</strong><span>{crc(row.amount)} · {date(row.date)}</span></li>)}</ul>
                    </div>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <h3>Reporte al {date(demoAsOf)}</h3>
                  <div className={styles.metrics}>
                    <div><span>{report.overdue.length} facturas vencidas</span><strong>{crc(report.overdueTotal)}</strong></div>
                    <div><span>Por vencer</span><strong>{crc(report.futureTotal)}</strong></div>
                    <div><span>Pagadas</span><strong>{report.paidCount}</strong></div>
                  </div>
                  <ul className={styles.breakdown}>
                    {report.rows.map(row => <li key={row.id}><span><strong>{row.id} · {row.status}</strong><small>{crc(row.amount)} − {crc(row.applied)} confirmado</small></span><strong>{crc(row.pending)}</strong></li>)}
                  </ul>
                  <p className={styles.note}>Saldo = importe menos abonos confirmados hasta el corte. No se registra ningún pago ni se modifica la información.</p>
                </>
              )}
              {step === 3 && (
                <>
                  <h3>Revise el borrador antes de contactar</h3>
                  {report.draft && <blockquote>Hola, {report.draft.client}. En nuestro ejemplo la factura {report.draft.invoice} tiene un saldo pendiente de {crc(report.draft.amount)} al {date(demoAsOf)}. ¿Podría confirmar si ya realizó el pago?</blockquote>}
                  <p>Verifique el saldo, la identidad y el canal autorizado. Una acción externa requiere reglas y aprobación acordadas. No hay destinatario real en este ejemplo.</p>
                  {decision === 'pending' ? (
                    <div className={styles.decision}>
                      <p><strong>Pendiente de aprobación</strong> · el mensaje no sale.</p>
                      <div className={styles.buttons}>
                        <button type="button" className={shared.button} onClick={() => dispatch('approve')}>Simular visto bueno</button>
                        <button type="button" className={styles.secondary} onClick={() => dispatch('reject')}>No aprobar</button>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.decision} role="status">
                      <strong>{decision === 'approved' ? 'Visto bueno simulado registrado' : 'Acción rechazada'}</strong>
                      <p>{decision === 'approved' ? 'En un proceso contratado, este sería el punto para comprobar permisos y decidir si se ejecuta. Aquí no se envía nada.' : 'El borrador queda sin enviar. Puede volver a revisar los datos.'}</p>
                    </div>
                  )}
                </>
              )}
            </div>
            <div className={styles.controls}>
              <button type="button" className={styles.secondary} onClick={() => dispatch('reset')}>Reiniciar ejemplo</button>
              {step > 0 && <button type="button" className={styles.secondary} onClick={() => dispatch('back')}>Anterior</button>}
              {step < 3 && <button type="button" className={shared.button} onClick={() => dispatch('next')}>{['Ver fuentes de ejemplo', 'Calcular reporte', 'Revisar borrador'][step]}</button>}
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <p><strong>Disponible aquí:</strong> una simulación con datos de ejemplo, cálculos y decisión local. <strong>Por definir en su proyecto:</strong> acceso a fuentes reales, integración, reglas de aprobación y acciones permitidas.</p>
          <a className={shared.button} href={contactHref} target="_blank" rel="noopener noreferrer" data-analytics-event="cta_whatsapp" data-analytics-label="Nexo demo de reporte de cobros y aprobación" data-analytics-location="nexo_approval_demo">Coordinar una demo de este proceso</a>
        </div>
      </div>
    </section>
  );
}
