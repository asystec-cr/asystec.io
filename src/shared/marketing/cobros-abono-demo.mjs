export const demoInvoices = [
  { id: 'DEMO-A', customer: 'Cliente de ejemplo A', balance: 48000 },
  { id: 'DEMO-B', customer: 'Cliente de ejemplo B', balance: 32000 },
];

export const demoPayment = 18000;

export function simulatePayment(selectedId) {
  if (!demoInvoices.some((invoice) => invoice.id === selectedId)) {
    throw new RangeError('Seleccioná una factura del ejemplo.');
  }

  return demoInvoices.map((invoice) => ({
    ...invoice,
    applied: invoice.id === selectedId ? demoPayment : 0,
    remaining: invoice.balance - (invoice.id === selectedId ? demoPayment : 0),
  }));
}
