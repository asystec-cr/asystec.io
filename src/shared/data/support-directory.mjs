// Public links validated against the current header, product login and manuals; see docs/seo/as37-support.md.
export const supportProducts = [
  { key: 'factura-pro', label: 'Factura Pro', description: 'Comprobantes, gastos, acceso y configuración.', links: [
    { label: 'Manual de Factura Pro', href: 'https://docs.facturacionapp.com/' },
    { label: 'Recuperar contraseña de Factura Pro', href: 'https://app.asystec.io/forgot-password' },
  ] },
  { key: 'cobros-pro', label: 'Cobros Pro', description: 'Cuentas por cobrar, clientes y acceso. La documentación pública está incompleta; usá soporte para dudas operativas.', links: [
    { label: 'Recuperar contraseña de Cobros Pro', href: 'https://cobros.asystec.io/forgot-password' },
  ] },
  { key: 'asystec-pos', label: 'Asystec POS', description: 'Caja, venta, inventario e instalación. Si no podés ingresar, contactá a tu administrador o soporte.', links: [
    { label: 'Manual de Asystec POS', href: 'https://asystec.gitbook.io/pos' },
  ] },
  { key: 'jrestaurante', label: 'JRestaurante', description: 'Consultas del sistema JRestaurante. Para Restaurante Pro, indicá la versión que usás al pedir asistencia.', links: [
    { label: 'Manual de JRestaurante', href: 'https://docs.jrestaurante.asystec.io/' },
  ] },
  { key: 'otros', label: 'Otro producto de Asystec', description: 'TallerApp, FitPro, Restaurante Pro, Nexo u otro sistema: indicá el producto y la versión. Si olvidaste el acceso, usá el portal de tu producto o contactá a soporte.', links: [] },
];

export const supportWhatsAppHref = (key = '') => {
  const product = supportProducts.find(item => item.key === key);
  const message = ['Hola Asystec, necesito soporte técnico.', 'Producto: ' + (product && product.key !== 'otros' ? product.label : ''), 'Qué pasó: ', 'Cuándo: '].join('\n');
  return 'https://wa.me/50689754741?text=' + encodeURIComponent(message);
};
