---
title: "Factura electrónica rechazada en Costa Rica: qué revisar antes de reenviar"
description: "Distinguí una factura rechazada de una que aún no tiene respuesta. Identificá el comprobante correcto y prepará el caso para soporte sin duplicar la emisión."
publishDate: "2026-12-30"
---

Si una factura electrónica no tiene respuesta, no la des por rechazada. Y si el cliente objeta un monto, eso tampoco demuestra que Hacienda rechazó el comprobante. Antes de generar otro documento, identificá el original y revisá qué dice la respuesta del validador.

## 1. Encontrá el comprobante correcto

Buscá por la clave del comprobante. Usá también el consecutivo, la fecha y la empresa emisora para corroborar el resultado. Si en ese negocio se emitieron dos ventas iguales, buscar solo por fecha e importe puede llevarte al documento equivocado.

Separá tres archivos o pantallas: el comprobante emitido, la respuesta del validador y la representación gráfica que recibió el cliente. El PDF de la factura por sí solo no demuestra que el validador la aceptó. La [guía oficial de comprobantes emitidos en Tico Factura](https://www.hacienda.go.cr/docs/GuiaparaConsultasdecomprobantesemitidos-v01.pdf) distingue los estados y muestra que, para documentos emitidos en esa herramienta, la respuesta y el XML enviado son descargas distintas.

## 2. Elegí qué revisar según el estado

| Lo que encontrás | Qué revisar primero |
| --- | --- |
| No hay respuesta del validador | Verificá el estado del mismo comprobante. Si usás Tico Factura, su guía indica que permite volver a enviar ese mismo documento al validador cuando está sin respuesta. Eso no equivale a emitir uno nuevo. |
| Hacienda rechazó el comprobante | Leé el motivo y corregí el dato señalado. El comprobante rechazado no tiene validez tributaria: el emisor debe emitir sin demora uno nuevo que haga referencia al rechazado. No emitás una nota de crédito ni de débito para anular ese comprobante. Usá una clave y un consecutivo nuevos; no reutilicés los del rechazado. |
| Figura aceptada, pero el cliente reporta un error | Separá la objeción del cliente del estado fiscal. Compartí el caso con quien revise el ajuste, sin etiquetarlo como rechazo de Hacienda. |

La regla para el rechazo de Hacienda está en el [artículo 19 del Reglamento de Comprobantes Electrónicos](https://www.hacienda.go.cr/docs/REGLAMENTO_DE_COMPROBANTES_ELECTRONICOS.pdf#page=23). No la apliqués a una factura aceptada solo porque el cliente objetó un dato. Si el receptor presentó un rechazo formal y Hacienda confirmó ese mensaje, es un caso distinto: el [artículo 20 del reglamento](https://www.hacienda.go.cr/docs/REGLAMENTO_DE_COMPROBANTES_ELECTRONICOS.pdf#page=24) dispone una nota de crédito que identifique el comprobante ajustado. Después, el emisor genera de inmediato el comprobante sustituto, con referencia al anterior y el motivo, y lo entrega al receptor. Este procedimiento de confirmación corresponde a obligados tributarios, no al consumidor final. Un correo del cliente no es esa confirmación.

## 3. Probá con dos ventas iguales

Imaginá dos ventas de ₡12.500 emitidas el mismo día. En la primera, el validador rechazó el comprobante e indicó un desacuerdo en la identificación del receptor. En la segunda todavía no hay respuesta. Agregá al ejercicio una tercera venta que figura aceptada pero cuyo cliente cuestiona la cantidad.

Anotá para cada una la clave, el estado y la próxima acción. El resultado correcto no son tres reenvíos: es un caso para corregir y sustituir el comprobante rechazado, otro para consultar el estado del pendiente y otro para revisar la objeción por separado. Usá comprobantes ficticios o capturas de demo, sin hacer envíos reales a Hacienda.

## 4. Si Hacienda rechazó el mensaje del receptor, revisá cuál XML falló

Ejemplo ficticio: Hacienda aceptó una factura de ₡18.000. El comprador envió una confirmación electrónica, pero Hacienda rechazó ese mensaje. En este caso, lo rechazado es el XML del receptor, no la factura del proveedor.

El [artículo 10 de la resolución técnica de comprobantes electrónicos](https://www.hacienda.go.cr/docs/Resolucion_General_sobre_disposiciones_tecnicas_comprobantes_electronicos_para.pdf#page=8) indica que el receptor debe generar un nuevo mensaje si Hacienda rechaza su confirmación. Revisá el motivo en la respuesta de ese mensaje. Como emisor, no dupliqués la factura ni emitás una nota de crédito solo por ese rechazo. Si Hacienda validó un rechazo formal de la factura por parte del receptor obligado tributario, revisá con tu responsable contable la nota de crédito y el comprobante sustituto que exige el artículo 20.

## Qué preparar para soporte

Anotá la empresa emisora, fecha y hora, estado exacto y texto del motivo si está disponible. Compartí la clave o consecutivo solo por el canal autorizado de tu equipo. Si adjuntás una captura, ocultá los datos que no hagan falta y no incluyás contraseñas, PIN ni llaves criptográficas.

Si ya usás Factura Pro y no encontrás la respuesta del validador, acudí a [soporte para clientes](/contact#soporte). Si estás evaluando el sistema, usá la demo con comprobantes de prueba, no con los documentos del incidente.

Si operás con varios emisores, revisá también [cómo probar el flujo con dos empresas](/blog/facturacion-electronica-varias-empresas). En una [demo de Factura Pro](/contact?producto=factura-pro#coordinar-demo) pedí que te muestren dónde encontrar el estado y la respuesta de un comprobante de prueba. Conocé más sobre [Factura Pro](/facturacionapp).
