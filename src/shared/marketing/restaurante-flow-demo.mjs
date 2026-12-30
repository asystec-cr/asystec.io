// Only invented example items; the values are final illustrative totals, not fiscal calculations.
export const sampleOrder = Object.freeze([
  Object.freeze({ id: 'A1', person: 'A', name: 'Casado de ejemplo', station: 'Cocina', amount: 3500 }),
  Object.freeze({ id: 'A2', person: 'A', name: 'Refresco de ejemplo', station: 'Bebidas', amount: 1000 }),
  Object.freeze({ id: 'B1', person: 'B', name: 'Hamburguesa de ejemplo', station: 'Cocina', amount: 4200 }),
  Object.freeze({ id: 'B2', person: 'B', name: 'Agua de ejemplo', station: 'Bebidas', amount: 800 }),
]);

export const total = sampleOrder.reduce((sum, line) => sum + line.amount, 0);
export const stationOrders = ['Cocina', 'Bebidas'].map((station) => ({
  station,
  lines: sampleOrder.filter((line) => line.station === station),
}));
export const splitAccounts = ['A', 'B'].map((person) => ({
  person,
  lines: sampleOrder.filter((line) => line.person === person),
  total: sampleOrder.filter((line) => line.person === person).reduce((sum, line) => sum + line.amount, 0),
}));

export const demoSteps = [
  { title: 'Pedido en mesa de ejemplo', detail: 'El mesero revisa cuatro líneas antes de enviar. No se ha enviado ninguna comanda.' },
  { title: 'Comanda por estación (simulada)', detail: 'Cada estación recibe únicamente sus líneas en este ejercicio. No se imprime ni se transmite un pedido real.' },
  { title: 'Preparación lista (simulada)', detail: 'El equipo verifica la preparación de ambas estaciones y revisa la misma cuenta antes del cobro.' },
  { title: 'Cuenta dividida por consumo', detail: 'Cada persona tiene sus propias líneas. La suma de las dos cuentas conserva el total; no se registra ningún pago ni comprobante.' },
];

export const advanceDemo = (current) => Math.min(demoSteps.length - 1, Math.max(0, current) + 1);
