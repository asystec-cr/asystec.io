import { productDemoHref } from '~/shared/marketing/demo-contact.mjs';
import type { LandingPageData } from '../seo-landings.data';

const contactCta = { label: 'Coordinar demo', href: productDemoHref('factura-pro') };
const whatsappCta = {
  label: 'Continuar en WhatsApp',
  analyticsLabel: 'Consultar por WhatsApp',
  href: 'https://wa.me/50689754741?text=Hola%20Asystec%2C%20quiero%20evaluar%20Factura%20Pro%20para%20mi%20negocio.',
};

export const facturaProProductPage: LandingPageData = {
  slug: 'facturacionapp',
  path: '/facturacionapp',
  kind: 'product',
  schemaType: 'SoftwareApplication',
  title: 'Factura Pro',
  seoTitle: 'Factura Pro de Asystec | Facturación electrónica Costa Rica',
  description:
    'Factura Pro de Asystec permite emitir comprobantes electrónicos y administrar clientes, cotizaciones, pagos y reportes desde la web en Costa Rica.',
  eyebrow: 'Producto Asystec',
  heroTitle: 'Factura Pro de Asystec: facturación electrónica para tu negocio',
  answer:
    'Factura Pro es una plataforma web de Asystec para negocios en Costa Rica que necesitan emitir comprobantes electronicos y administrar clientes, productos o servicios, cotizaciones, pagos y reportes. La demo permite confirmar si este alcance basta o si la operacion requiere POS, cobros, inventario o integraciones.',
  intro:
    'Revisa el flujo desde el cliente y la cotizacion hasta el comprobante, el pago y el reporte. Asi puedes comparar el producto con tu operacion real sin asumir funciones que deban validarse.',
  primaryCta: contactCta,
  secondaryCta: whatsappCta,
  heroNote: 'Se abre un mensaje preparado. Revisalo y envialo desde WhatsApp.',
  highlights: [
    'Comprobantes electronicos y datos comerciales en un solo flujo.',
    'Clientes y catalogo de productos o servicios.',
    'Cotizaciones y pagos para dar seguimiento a la operacion.',
    'Reportes para consultar la actividad registrada.',
  ],
  modules: ['Comprobantes', 'Clientes', 'Productos o servicios', 'Cotizaciones', 'Pagos', 'Reportes'],
  modulesTitle: 'Procesos que conviene revisar en Factura Pro',
  modulesIntro:
    'En la demo revisamos una cotización, un comprobante y un pago de prueba. Usá datos ficticios para ver cómo encaja el flujo en tu negocio.',
  sections: [
    {
      title: 'Del cliente y la cotizacion al comprobante',
      body: 'Cuando clientes, catalogos, cotizaciones y comprobantes se trabajan en herramientas separadas, se repiten datos y aumenta la posibilidad de inconsistencias. Factura Pro permite evaluar ese recorrido dentro de una plataforma web.',
      items: [
        'Datos de clientes para reutilizar en la operacion',
        'Catalogo de productos o servicios',
        'Cotizaciones antes de emitir el comprobante',
        'Comprobantes electronicos dentro del flujo comercial',
      ],
    },
    {
      title: 'Pagos y seguimiento administrativo',
      body: 'Registrar el pago junto con la actividad comercial ayuda a consultar que ocurrio despues de emitir. Si el negocio maneja credito, abonos, vencimientos, saldos o estados de cuenta, conviene validar tambien Cobros Pro o una solucion de cuentas por cobrar.',
      items: [
        'Pagos vinculados al proceso comercial',
        'Consulta de informacion para seguimiento',
        'Reportes segun los datos registrados',
        'Evaluacion separada de cartera y cobranza cuando aplique',
      ],
    },
    {
      title: 'Qué llevar a una demo de Factura Pro',
      body: 'Con un ejemplo ficticio alcanza. Contanos qué tipos de comprobantes emitís, cómo registrás pagos y qué reportes necesitás. No hace falta compartir cédulas, facturas ni XML reales.',
      items: [
        'Tipos de comprobante que utiliza la operacion',
        'Ejemplos ficticios de clientes, productos o servicios',
        'Forma actual de cotizar y registrar pagos',
        'Consultas y reportes necesarios para administrar',
        'Probá un caso ficticio: dos servicios a ₡12.500 cada uno. Compará el subtotal de ₡25.000 entre la cotización y el comprobante de muestra; luego revisá cómo quedaría un pago simulado, sin emitir ni cobrar de verdad.',
      ],
    },
    {
      title: 'Funciones que deben confirmarse antes de decidir',
      body: 'POS, inventario, credito avanzado, facturacion recurrente, contabilidad, migraciones e integraciones no deben asumirse como parte del alcance estandar. Se revisan en la demo y pueden requerir otro producto, configuracion o desarrollo adicional.',
      items: [
        'Caja, ventas presenciales e inventario',
        'Creditos, abonos, saldos y estados de cuenta',
        'Importacion o migracion de datos historicos',
        'Integraciones, automatizaciones o reportes especiales',
      ],
    },
  ],
  decisionTable: {
    title: 'Criterios para evaluar Factura Pro',
    body: 'Usa estas preguntas para decidir si Factura Pro cubre el flujo principal o si necesitas combinarlo con otra solucion Asystec.',
    rows: [
      {
        factor: 'Comprobantes',
        question: 'Que documentos emite el negocio y que datos necesita conservar en cada operacion?',
        impact: 'Define el flujo que debe demostrarse antes de adoptar la plataforma.',
      },
      {
        factor: 'Clientes y catalogo',
        question: 'Como administra clientes, productos, servicios y cotizaciones actualmente?',
        impact: 'Permite revisar la calidad de los datos y evitar trabajo duplicado.',
      },
      {
        factor: 'Pagos y cobranza',
        question: 'Solo registra pagos o tambien maneja credito, abonos, vencimientos y estados de cuenta?',
        impact: 'Aclara si Factura Pro basta o si conviene evaluar Cobros Pro y cuentas por cobrar.',
      },
      {
        factor: 'Operacion de venta',
        question: 'Necesita caja, ventas presenciales, inventario, lectores o trabajo por sucursal?',
        impact: 'Ayuda a separar facturacion web de un alcance POS o multi-sucursal.',
      },
      {
        factor: 'Datos e integraciones',
        question: 'Que informacion debe importarse y con cuales sistemas debe conectarse?',
        impact: 'Determina las muestras, validaciones e integraciones que deben cotizarse por separado.',
      },
    ],
  },
  faqs: [
    {
      question: '¿Qué es Factura Pro de Asystec?',
      answer:
        'Factura Pro es un producto web de Asystec para negocios en Costa Rica que necesitan emitir comprobantes electronicos y administrar clientes, productos o servicios, cotizaciones, pagos y reportes.',
    },
    {
      question: 'Cuando conviene Factura Pro frente a un sistema POS?',
      answer:
        'Conviene evaluarlo cuando el proceso principal es administrar clientes, cotizaciones, comprobantes, pagos y reportes desde la web. Si el negocio necesita caja, venta presencial, inventario o hardware, debe comparar el alcance con Asystec POS.',
    },
    {
      question: 'Factura Pro permite trabajar con productos y servicios?',
      answer:
        'Factura Pro incluye un catálogo de productos o servicios. La demo permite revisar cómo se configuran los datos que necesita tu operación y qué información debe prepararse antes de comenzar.',
    },
    {
      question: 'Se pueden registrar cotizaciones y pagos?',
      answer:
        'Cotizaciones y pagos forman parte del alcance visible de Factura Pro. Si el negocio necesita credito, abonos, vencimientos, saldos o estados de cuenta, conviene evaluar tambien Cobros Pro.',
    },
    {
      question: 'Se pueden migrar clientes y productos desde otro sistema?',
      answer:
        'La migración no debe asumirse. Para la primera demo, recreá los campos de tu archivo con datos ficticios. Antes de confirmar una importación, hay que revisar el formato, la calidad de los datos, el volumen y el historial que querés trasladar.',
    },
    {
      question: 'Factura Pro incluye inventario, contabilidad o integraciones?',
      answer:
        'Esas capacidades deben validarse en la demo. Segun la necesidad, pueden requerir Asystec POS, Cobros Pro, una integracion o una plataforma a medida.',
    },
  ],
  related: [
    { label: 'Ingresar a Factura Pro', href: 'https://app.asystec.io/login' },
    { label: 'Facturacion electronica', href: '/soluciones/facturacion-electronica' },
    { label: 'Requisitos de factura electronica', href: '/guias/factura-electronica-costa-rica-requisitos' },
    {
      label: 'Cómo probar la facturación de dos empresas',
      href: '/blog/facturacion-electronica-varias-empresas',
    },
    {
      label: 'Cambiar de sistema de facturacion',
      href: '/guias/como-cambiar-sistema-facturacion-electronica',
    },
    { label: 'Cobros Pro', href: '/cobrosapp' },
    { label: 'Cuentas por cobrar', href: '/soluciones/cuentas-por-cobrar' },
    { label: 'Asystec POS', href: '/asystec-pos' },
    { label: 'Servicios profesionales', href: '/industrias/servicios-profesionales' },
    { label: 'Casos publicos', href: '/casos' },
  ],
  relatedTitle: 'Compara Factura Pro con el resto del flujo',
  relatedIntro:
    'Estas paginas ayudan a separar facturacion, venta presencial, cobranza, migracion y necesidades propias de una empresa de servicios.',
  finalCta: {
    title: 'Probá Factura Pro con un ejemplo ficticio',
    body: 'Revisemos una cotización, un comprobante y un pago de prueba. Si continuás por WhatsApp, contanos qué querés probar sin adjuntar cédulas, facturas ni XML reales.',
    primary: contactCta,
    secondary: whatsappCta,
  },
  image: '/images/portfolio/facturacionapp.png',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
};
