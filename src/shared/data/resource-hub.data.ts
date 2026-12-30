import { productDemoHref } from '~/shared/marketing/demo-contact.mjs';

type Destination = { label: string; href: string };

export type ProductResource = {
  id: string;
  name: string;
  productHref: string;
  description: string;
  guide: Destination;
  documentation?: Destination;
  demo: Destination;
};

// Public destinations only. Keep the product distinction explicit; an
// evaluation guide is not a verified operation manual. Editorial maintenance:
// check links and the product's current documentation before adding destinations.
export const productResources: ProductResource[] = [
  {
    id: 'asystec-pos',
    name: 'Asystec POS',
    productHref: '/asystec-pos',
    description: 'Ventas, caja e inventario de un comercio.',
    guide: { label: 'Guía para migrar de POS', href: '/guias/como-migrar-sistema-pos' },
    documentation: { label: 'Documentación de Asystec POS', href: 'https://asystec.gitbook.io/pos' },
    demo: { label: 'Coordinar demo de Asystec POS', href: productDemoHref('asystec-pos') },
  },
  {
    id: 'factura-pro',
    name: 'Factura Pro',
    productHref: '/facturacionapp',
    description: 'Facturación electrónica y gestión de comprobantes.',
    guide: { label: 'Guía para cambiar de facturador', href: '/guias/como-cambiar-sistema-facturacion-electronica' },
    documentation: { label: 'Documentación de Factura Pro', href: 'https://docs.facturacionapp.com/' },
    demo: { label: 'Coordinar demo de Factura Pro', href: productDemoHref('factura-pro') },
  },
  {
    id: 'cobros-pro',
    name: 'Cobros Pro',
    productHref: '/cobrosapp',
    description: 'Cuentas por cobrar, seguimiento y gestión de clientes.',
    guide: { label: 'Guía para organizar cuentas por cobrar', href: '/guias/como-organizar-cuentas-por-cobrar' },
    documentation: { label: 'Guía de clientes de Cobros Pro', href: 'https://docs.cobrosapp.com/modulos/clientes' },
    demo: { label: 'Coordinar demo de Cobros Pro', href: productDemoHref('cobros-pro') },
  },
  {
    id: 'restaurante-pro',
    name: 'Restaurante Pro',
    productHref: '/restaurante-pro',
    description: 'Mesas, comandas, cocina y caja. Confirmá versión, equipos y flujo antes de operar.',
    guide: { label: 'Guía para evaluar POS de restaurantes', href: '/industrias/restaurantes' },
    demo: { label: 'Coordinar demo de Restaurante Pro', href: productDemoHref('restaurante-pro') },
  },
  {
    id: 'nexo',
    name: 'Nexo de Asystec',
    productHref: '/agente-nexo',
    description: 'Automatización a medida: fuentes, resultados y aprobaciones según el proceso acordado.',
    guide: { label: 'Preguntas sobre Nexo', href: '/agente-nexo#preguntas' },
    demo: { label: 'Definir una tarea con Nexo', href: '/agente-nexo#contacto' },
  },
  {
    id: 'fitpro',
    name: 'FitPro',
    productHref: '/fitpro',
    description: 'Membresías, clases y operación del centro fitness.',
    guide: { label: 'Guía para gimnasios', href: '/industrias/gimnasios' },
    demo: { label: 'Preparar demo de FitPro', href: '/fitpro#contacto-fitpro' },
  },
  {
    id: 'tallerapp',
    name: 'TallerApp',
    productHref: '/tallerapp',
    description: 'Órdenes de trabajo, seguimiento y cobros del taller.',
    guide: { label: 'Guía para talleres', href: '/industrias/talleres' },
    demo: { label: 'Consultar demo de TallerApp', href: '/contact#coordinar-demo' },
  },
  {
    id: 'plataformas',
    name: 'Plataformas a medida',
    productHref: '/plataformas',
    description: 'Mapear un proceso, sus sistemas, datos y necesidades de integración.',
    guide: { label: 'Guía para evaluar integraciones', href: '/soluciones/integraciones' },
    demo: { label: 'Consultar sobre una plataforma', href: '/contact#coordinar-demo' },
  },
];

export const sharedResources = [
  { label: 'Acceso desde celular o computadora', href: '/recursos/uso-por-dispositivo.html' },
  { label: 'Preguntas frecuentes de Asystec', href: '/faqs' },
  { label: 'Soporte para clientes', href: '/contact#soporte' },
  { label: 'Estado de sistemas Asystec', href: 'https://status.asysteccr.com/' },
];

export const otherDocumentation = [
  { label: 'Documentación de JRestaurante', href: 'https://docs.jrestaurante.asystec.io/' },
  { label: 'Ayuda para otros sistemas, incluido Jas Admin', href: '/contact#soporte' },
];
