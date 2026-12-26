// Verified against product documentation and the source snapshot noted in docs/seo/as36-integraciones.md.
// "condicional" does not imply production availability for a particular tenant.
export const integrationCatalog = [
  {
    "key": "hacienda",
    "status": "nativa",
    "label": "Nativa · configuración por empresa",
    "title": "Comprobantes electrónicos con Hacienda",
    "products": "Factura Pro y Asystec POS",
    "connect": "Cada emisor con el servicio de comprobantes electrónicos de Hacienda.",
    "data": "Envía comprobantes y consulta la respuesta de aceptación, rechazo o pendiente. La aceptación no se presume por haber guardado una venta local.",
    "requirements": "Emisor y credenciales configurados, permisos necesarios, conexión y comprobación de respuesta.",
    "owner": "Administrador del emisor y soporte técnico de Asystec.",
    "link": {
      "url": "https://docs.facturacionapp.com/guias-y-tutoriales/como-crear-factura-electronica",
      "label": "Manual Factura Pro"
    },
    "reference": {
      "url": "https://www.hacienda.go.cr/docs/ComprobantesElectronicosAPI.html",
      "label": "Referencia técnica Hacienda"
    }
  },
  {
    "key": "gmail",
    "status": "nativa",
    "label": "Nativa · autorización de cuenta",
    "title": "Correo de gastos (Gmail)",
    "products": "Factura Pro",
    "connect": "La cuenta Gmail que autoriza el negocio con el módulo de gastos.",
    "data": "Consulta correos y procesa comprobantes adjuntos que correspondan. No confirma por sí sola la conciliación ni la aprobación fiscal de cada gasto.",
    "requirements": "Cuenta autorizada, consentimiento para los permisos solicitados, configuración y revisión de sincronización. Puede retirarse el acceso; como alternativa, usar XML manual.",
    "owner": "Titular de la cuenta y administrador de gastos.",
    "link": {
      "url": "https://docs.facturacionapp.com/guias-y-tutoriales/configuracion-de-correo-gastos",
      "label": "Configurar correo de gastos"
    },
    "reference": {
      "url": "https://developers.google.com/workspace/gmail/api/guides",
      "label": "Documentación Gmail"
    }
  },
  {
    "key": "xml",
    "status": "nativa",
    "label": "Nativa · importación manual",
    "title": "Ingreso manual de XML de proveedores",
    "products": "Factura Pro",
    "connect": "Archivos de comprobantes suministrados por el proveedor hacia el módulo de gastos.",
    "data": "Importa datos del XML seleccionado. No es un conector continuo con el proveedor; revisar duplicados, identidad y resultado.",
    "requirements": "Archivo XML válido y usuario con permiso de gastos; confirmar el resultado por archivo antes de repetir.",
    "owner": "Responsable de gastos de la empresa.",
    "link": {
      "url": "https://docs.facturacionapp.com/guias-y-tutoriales/guia-para-ingresar-gastos-manualmente-xml",
      "label": "Manual de ingreso XML"
    }
  },
  {
    "key": "catalogo",
    "status": "nativa",
    "label": "Nativa · carga de archivos",
    "title": "Catálogo de productos y clientes",
    "products": "Asystec POS",
    "connect": "Una muestra de datos desde el sistema anterior hacia el catálogo del POS.",
    "data": "Importación por plantilla de productos o clientes, análisis de filas y errores. No sincroniza automáticamente dos inventarios ni promete importar todo el historial.",
    "requirements": "Plantilla de la versión elegida, códigos únicos, mapeo y revisión de filas válidas; confirmar movimientos de stock y precios por separado.",
    "owner": "Administrador de catálogo y equipo de implementación.",
    "link": {
      "url": "https://asystec.gitbook.io/pos/guias-operativas/catalog-and-inventory",
      "label": "Manual de catálogo e inventario"
    }
  },
  {
    "key": "meta",
    "status": "condicional",
    "label": "Implementada · conexión a verificar",
    "title": "Formularios instantáneos de Meta",
    "products": "Cobros Pro · CRM/Ventas",
    "connect": "Página y formularios de Meta que la empresa autoriza con la bandeja comercial de Cobros Pro.",
    "data": "Recibe prospectos de los formularios habilitados y crea o vincula contactos, conversaciones y oportunidades. No crea campañas ni promete convertir leads en ventas.",
    "requirements": "Página/formulario autorizados, permisos y revisión de Meta aplicables, configuración por empresa, responsable y prueba de un lead sintético. No habilitar mensajes automáticos sin autorización.",
    "owner": "Administrador de la página, responsable comercial y soporte de Cobros Pro.",
    "link": {
      "url": "/cobrosapp",
      "label": "Consultar alcance en Cobros Pro"
    },
    "reference": {
      "url": "https://developers.facebook.com/documentation/ads-commerce/marketing-api/guides/lead-ads/retrieving",
      "label": "Documentación oficial Meta"
    }
  },
  {
    "key": "whatsapp",
    "status": "condicional",
    "label": "Implementada · proveedor y reglas a verificar",
    "title": "Mensajería de WhatsApp",
    "products": "Cobros Pro",
    "connect": "Instancia de mensajería configurada por la empresa con sus conversaciones y notificaciones.",
    "data": "Envía mensajes y ciertos adjuntos según función, estado, destinatario y permisos. Una solicitud en cola no equivale a entrega confirmada.",
    "requirements": "Instancia/proveedor compatible y autorizado, consentimiento y reglas aplicables al destinatario, configuración de envío, verificación de entrega. No presume una integración directa con una API concreta ni envío masivo.",
    "owner": "Administrador de la empresa, responsable comercial/soporte y proveedor de mensajería.",
    "link": {
      "url": "/cobrosapp",
      "label": "Consultar alcance en Cobros Pro"
    },
    "reference": {
      "url": "https://developers.facebook.com/documentation/business-messaging/whatsapp/overview",
      "label": "Referencia general WhatsApp Business"
    }
  },
  {
    "key": "mcp",
    "status": "condicional",
    "label": "Implementada · acceso de lectura a verificar",
    "title": "Conexiones de IA mediante MCP",
    "products": "Cobros Pro",
    "connect": "Cliente de IA compatible con una conexión personal autorizada de Cobros Pro.",
    "data": "Consultas de empresa y, según permisos, datos de clientes, facturas y cobranza. Solo lectura en este conector; no registra pagos ni modifica documentos.",
    "requirements": "Suscripción y permisos vigentes, conexión personal y cliente que admita el transporte/autenticación requeridos. Confirmar acceso en el entorno objetivo; no compartir tokens.",
    "owner": "Usuario autorizado y soporte de Cobros Pro.",
    "link": {
      "url": "/cobrosapp",
      "label": "Consultar alcance de Conexiones de IA"
    },
    "reference": {
      "url": "https://modelcontextprotocol.io/docs/learn/architecture",
      "label": "Referencia del protocolo MCP"
    }
  },
  {
    "key": "tilopay",
    "status": "condicional",
    "label": "Implementada en código · disponibilidad a confirmar",
    "title": "Pasarela de pagos (Tilopay)",
    "products": "Cobros Pro",
    "connect": "Los flujos compatibles de checkout y eventos de pago con la pasarela configurada.",
    "data": "Solicitudes y estados de pago en los flujos implementados. Una notificación recibida no confirma una factura abonada: verificar asociación, monto, moneda y estado contra la fuente.",
    "requirements": "Cuenta autorizada, configuración de pasarela y callbacks, pruebas en entorno aislado y confirmación expresa del alcance antes de activar producción.",
    "owner": "Administrador del comercio, soporte de Cobros Pro y proveedor de pagos.",
    "link": {
      "url": "/cobrosapp",
      "label": "Consultar disponibilidad"
    },
    "reference": {
      "url": "https://tilopay.com/developers",
      "label": "Referencia oficial Tilopay"
    }
  },
  {
    "key": "voice",
    "status": "condicional",
    "label": "Implementada en código · disponibilidad a confirmar",
    "title": "Telefonía del agente en navegador",
    "products": "Cobros Pro",
    "connect": "Componente de voz del CRM con proveedor de llamadas compatible (Twilio en el código revisado).",
    "data": "Preparación de llamadas salientes y recepción de estados del proveedor. No prometer grabación, transcripción ni disponibilidad para cada cliente.",
    "requirements": "Permiso de llamadas, cuenta/proveedor autorizado, configuración, dispositivos y pruebas de entorno. Confirmar uso permitido y costo antes de activar.",
    "owner": "Administrador de la empresa, responsable de atención y soporte técnico.",
    "link": {
      "url": "/cobrosapp",
      "label": "Consultar disponibilidad"
    },
    "reference": {
      "url": "https://www.twilio.com/docs/voice/sdks/javascript",
      "label": "Referencia oficial del proveedor"
    }
  },
  {
    "key": "webchat",
    "status": "condicional",
    "label": "Implementada en código · disponibilidad a confirmar",
    "title": "Chat web integrado a atención",
    "products": "Cobros Pro",
    "connect": "Widget de conversación del sitio autorizado con la bandeja de mensajes.",
    "data": "Configuración del widget, creación de sesión y mensajes para la conversación. El alcance y activación por empresa requieren prueba.",
    "requirements": "Sitio y empresa autorizados, configuración de origen, política de datos y responsable de atención, prueba completa antes de publicar el widget.",
    "owner": "Responsable web del negocio y soporte Cobros Pro.",
    "link": {
      "url": "/cobrosapp",
      "label": "Consultar disponibilidad"
    }
  },
  {
    "key": "rest",
    "status": "custom",
    "label": "A medida · API autorizada",
    "title": "Sistemas externos mediante API",
    "products": "Cobros Pro y plataformas a medida",
    "connect": "Sistema del negocio con las operaciones expresamente habilitadas por una API.",
    "data": "Consultas o acciones según contrato, permisos, campos y fuente de verdad. No equivale a un catálogo universal de conectores ni permite cualquier escritura.",
    "requirements": "Diagnóstico técnico, credenciales seguras con permisos mínimos, mapeo, control de duplicados, pruebas de errores y responsabilidades.",
    "owner": "Equipo técnico del sistema origen y Asystec.",
    "link": {
      "url": "/contact?producto=cobros-pro#coordinar-demo",
      "label": "Evaluar alcance de API"
    }
  },
  {
    "key": "banco",
    "status": "unverified",
    "label": "No disponible como conector estándar verificado",
    "title": "SINPE y conciliación bancaria automática",
    "products": "Asystec POS / Cobros Pro",
    "connect": "Registro operativo de un pago frente a la cuenta bancaria real.",
    "data": "El POS documenta registrar SINPE como método de pago; ese registro no confirma el abono bancario. No se verificó un conector bancario nativo de conciliación automática para estos productos.",
    "requirements": "Revisar la cuenta receptora y referencias; si se necesita automatizar, evaluar acceso autorizado del banco/proveedor y pruebas de correspondencia. Sin transferir fondos en la evaluación.",
    "owner": "Administrador financiero y proveedor/banco.",
    "link": {
      "url": "https://asystec.gitbook.io/pos/guias-operativas/sales-and-cash",
      "label": "Manual de ventas y caja"
    }
  },
  {
    "key": "otros",
    "status": "unverified",
    "label": "No disponible como conector estándar verificado",
    "title": "Otros ERP, marketplaces y hojas de cálculo en vivo",
    "products": "Portafolio Asystec",
    "connect": "Otras herramientas que el negocio usa hoy.",
    "data": "No se confirmó un conector nativo estándar para todos los servicios ni una sincronización bidireccional general. Una importación de archivo no equivale a sincronizar la hoja en tiempo real.",
    "requirements": "Identificar proveedor, versión, API, origen/destino, volumen, límites y permisos; evaluar un desarrollo a medida cuando sea viable.",
    "owner": "Administrador del sistema y equipo de implementación.",
    "link": {
      "url": "/contact",
      "label": "Evaluar una integración específica"
    }
  }
];
