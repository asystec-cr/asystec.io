// Fictional, fixed sources. No requests to a provider or real business system.
export const demoAsOf = '2027-01-15';
export const demoInvoices = Object.freeze([
  Object.freeze({ id: 'DEMO-101', client: 'Cliente A', amount: 48000, due: '2027-01-10' }),
  Object.freeze({ id: 'DEMO-102', client: 'Cliente B', amount: 32000, due: '2027-01-12' }),
  Object.freeze({ id: 'DEMO-103', client: 'Cliente C', amount: 25000, due: '2027-01-08' }),
  Object.freeze({ id: 'DEMO-104', client: 'Cliente D', amount: 20000, due: '2027-01-20' }),
]);
export const demoPayments = Object.freeze([
  Object.freeze({ id: 'AB-DEMO-01', invoiceId: 'DEMO-101', amount: 18000, date: '2027-01-11' }),
  Object.freeze({ id: 'AB-DEMO-02', invoiceId: 'DEMO-103', amount: 25000, date: '2027-01-09' }),
]);

export const demoSteps = ['Petición', 'Fuentes', 'Resultado', 'Aprobación'];

export function buildDemoReport(invoices = demoInvoices, payments = demoPayments, asOf = demoAsOf) {
  const rows = invoices.map(invoice => {
    const applied = payments.filter(p => p.invoiceId === invoice.id && p.date <= asOf).reduce((sum, p) => sum + p.amount, 0);
    const pending = Math.max(0, invoice.amount - applied);
    return { ...invoice, applied, pending, status: pending === 0 ? 'Pagada' : invoice.due < asOf ? 'Vencida' : 'Por vencer' };
  });
  const overdue = rows.filter(row => row.status === 'Vencida');
  const future = rows.filter(row => row.status === 'Por vencer');
  return {
    rows, overdue, future,
    overdueTotal: overdue.reduce((sum, row) => sum + row.pending, 0),
    futureTotal: future.reduce((sum, row) => sum + row.pending, 0),
    paidCount: rows.filter(row => row.status === 'Pagada').length,
    draft: overdue[0] ? {
      invoice: overdue[0].id, client: overdue[0].client, amount: overdue[0].pending,
    } : null,
  };
}

/** @typedef {{step: number, decision: 'pending' | 'approved' | 'rejected'}} DemoState */
/** @typedef {'next' | 'back' | 'approve' | 'reject' | 'reset'} DemoAction */
/** @type {DemoState} */
export const initialDemoState = Object.freeze({ step: 0, decision: 'pending' });
/** @param {DemoState} state @param {DemoAction} action @returns {DemoState} */
export function demoReducer(state, action) {
  switch (action) {
    case 'next':
      return state.step < 3 ? { step: state.step + 1, decision: 'pending' } : state;
    case 'back':
      return state.step > 0 ? { step: state.step - 1, decision: 'pending' } : state;
    case 'approve':
      return state.step === 3 && state.decision === 'pending' ? { ...state, decision: 'approved' } : state;
    case 'reject':
      return state.step === 3 && state.decision === 'pending' ? { ...state, decision: 'rejected' } : state;
    case 'reset':
      return initialDemoState;
    default:
      return state;
  }
}
