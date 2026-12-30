# AS-33 — Intención principal y enlaces de los tres artículos públicos
Revisión 26 de diciembre de 2026 (Costa Rica), base `894f2aaae41f5b1f3c396ff6f1fba86752cbcf9e`.

## Mapa de intenciones y recorrido
Cada artículo se mantiene en su URL existente (sin redirecciones, publicación duplicada, cambios de fecha ni nueva landing). No se promete capacidad de producto que no se haya demostrado. Las preguntas y los ejemplos son originales, construidos alrededor de escenarios de prueba ficticios.

| Intención principal | URL canónica | Industria / entrada | Siguiente paso coherente |
| --- | --- | --- | --- |
| Cómo cuadrar caja de minisúper con efectivo, tarjeta y SINPE | /blog/como-cuadrar-caja-minisuper | /industrias/minisuper (enlace entrante publicado) | /soluciones/control-de-caja → /asystec-pos → /contact?producto=asystec-pos#coordinar-demo |
| Cómo probar una devolución parcial y su efecto en caja e inventario | /blog/como-probar-devolucion-parcial-pos | /soluciones/control-de-caja (enlace publicado); /industrias/retail (entrante propuesto en #102) | /blog/como-cuadrar-caja-minisuper y /soluciones/inventario → /asystec-pos → demo POS |
| Cómo evaluar facturación electrónica para varias empresas/emisores | /blog/facturacion-electronica-varias-empresas | /facturacionapp (enlace publicado); /industrias/despachos-contables (entrante propuesto en #132) | /guias/como-cambiar-sistema-facturacion-electronica → /facturacionapp → demo Factura Pro |

Las páginas comerciales de control de caja y producto mantienen intención de evaluación/compra, y los artículos responden preguntas prácticas sin sustituirlas. La guía de migración tiene su intención propia. AS-24 #102, head f9ec0e879dd282db73cca3c0d2f21e9e40b1afe9, propone retail → devolución; AS-18 #132, head cb618705a9623deea34fcd61edb5a18969c4042f, propone despachos → dos emisores. Ambos siguen sin publicar. No enlazar desde los artículos a una ruta todavía no publicada; #102 y #132 deben verificarse al publicar juntos o por separado. No editar el archivo compartido seo-landings.data.ts en esta rama. El inventario de 26 PR abiertos no muestra cambios en los tres artículos. #125 (cierre ciego, procedimiento de conteo independiente), #116 (cobro mixto sin duplicar una venta), #121 y #106 (estado/recepción de comprobantes) conservan intenciones específicas distintas; no crear una segunda URL para el cuadre por medio de pago ni para la prueba con dos emisores.

## Evidencia local cualitativa (no volumen de búsquedas)
Consulta web de resultados el 26/12/2026:
- Cierre/caja por medio de pago: [miPOS, ayuda del punto de venta](https://www.mipos.co.cr/ayuda/punto-de-venta), [Creasys CR, POS supermercado](https://creasyscr.com/pos-supermercado/): contenido del mercado CR sobre apertura/cierre, efectivo, tarjeta y SINPE.
- Devolución de producto: [Fygaro, ayuda](https://help.fygaro.com/es/article/devolucion-de-productos-1itchu7/), [Billo](https://gobillo.com/plan/): contenido sobre unidades devueltas y devoluciones parciales. Se usa solo para clasificar intención, no para inferir capacidades Asystec ni copiar texto.
- Multiempresa: [Alegra Costa Rica para contadores](https://www.alegra.com/costarica/contadores/), [FACBOX multiempresa](https://facbox.com/multiempresa-facturacion-electronica-costa-rica), [FactuWorks contadores](https://factuworks.com/soluciones/contadores): presencia de oferta para equipos con varios emisores; no demuestra volumen ni autoriza afirmar que Factura Pro permite cambiar de empresa en una sesión.

## Comprobaciones
HTTP 200 y canonical absoluto igual a https://asystec.io más la ruta el 26/12/2026: los tres artículos y /industrias/minisuper, /industrias/retail, /soluciones/control-de-caja, /soluciones/inventario, /asystec-pos, /facturacionapp, /guias/como-cambiar-sistema-facturacion-electronica, /guias/factura-electronica-costa-rica-requisitos. Los tres artículos enlazan a su producto y demo preseleccionada. Las rutas existentes están a salvo; no añadimos otra URL ni cambiamos frontmatter. Ejecutar `node --test tests/as33-blog-intents.test.mjs`, `npm run build` y comprobar las tres URLs en el preview inmutable (desktop/móvil, FAQ, enlaces y CTA sin envío). Antes de cerrar AS-33 verificar producción y las rutas entrantes de #102/#132, no confundir preview con publicación.

## Medición
Search Console: tras verificar publicación e indexación, comparar clics orgánicos no de marca por página en períodos de 28 días completos; excluir consultas de marca (variantes de Asystec, Factura Pro, Cobros Pro, Nexo) y documentar consultas anonimizadas/limitaciones. Separar impresiones de clics y no tratar clics como leads. La aparición de ofertas en búsqueda no permite inferir demanda cuantitativa ni prometer aumento. Tomar línea base de cada URL antes de publicar cuando esté disponible y revisar tendencias, sin duplicar páginas por variaciones de la misma búsqueda.
